import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const BLOG_DIR = path.join(process.cwd(), 'src', 'content', 'blog');
const WORDS_PER_MINUTE = 200;

export interface BlogStat {
  value: string;
  label: string;
}

export interface BlogPost {
  slug: string;
  /** Position in publication order, starting at 1. */
  number: number;
  title: string;
  date: string;
  excerpt: string;
  topic?: string;
  series?: string;
  /** Cover used on the home page feature and in link previews. Not shown in the article. */
  image?: string;
  stats?: BlogStat[];
  readingTime: number;
  content: string;
}

export interface Topic {
  name: string;
  slug: string;
  count: number;
}

function readPost(slug: string): Omit<BlogPost, 'number'> {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.md`), 'utf8');
  const { data, content } = matter(raw);
  const wordCount = content.trim().split(/\s+/).length;

  return {
    slug,
    title: data.title,
    date: data.date,
    excerpt: data.excerpt ?? '',
    topic: data.topic,
    series: data.series,
    image: data.image,
    stats: data.stats,
    readingTime: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
    content,
  };
}

/** All posts, newest first. */
export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => readPost(file.replace(/\.md$/, '')))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((post, index) => ({ ...post, number: index + 1 }))
    .reverse();
}

export function getPostBySlug(slug: string): BlogPost | null {
  return getAllPosts().find((post) => post.slug === slug) ?? null;
}

export function topicSlug(topic: string): string {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Topics in use, largest first. */
export function getTopics(): Topic[] {
  const counts = new Map<string, number>();
  for (const { topic } of getAllPosts()) {
    if (topic) counts.set(topic, (counts.get(topic) ?? 0) + 1);
  }
  return [...counts]
    .map(([name, count]) => ({ name, slug: topicSlug(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Every post in a series, oldest first. */
export function getSeries(series: string): BlogPost[] {
  return getAllPosts()
    .filter((post) => post.series === series)
    .reverse();
}

/** Further reading: same topic first, then the newest. Series posts are listed separately. */
export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const others = getAllPosts().filter(
    (other) => other.slug !== post.slug && !(post.series && other.series === post.series),
  );
  const sameTopic = others.filter((other) => post.topic && other.topic === post.topic);
  const rest = others.filter((other) => !sameTopic.includes(other));
  return [...sameTopic, ...rest].slice(0, limit);
}
