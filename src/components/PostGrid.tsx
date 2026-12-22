import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';
import { formatDate } from '@/lib/format';

export default function PostGrid({ posts, headingLevel = 'h3' }: { posts: BlogPost[]; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;

  return (
    <ul className="ruled sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug} className="flex">
          <Link
            href={`/blog/${post.slug}/`}
            className="group flex w-full flex-col p-6 transition-colors hover:bg-panel focus-visible:-outline-offset-2"
          >
            <span className="meta flex justify-between gap-4">
              <span>No. {String(post.number).padStart(2, '0')}</span>
              {post.topic && <span className="text-topic">{post.topic}</span>}
            </span>
            <Heading className="mt-4 text-xl font-semibold leading-snug tracking-tight group-hover:text-accent">
              {post.title}
            </Heading>
            <span className="mb-5 mt-2.5 leading-normal text-ink-soft">{post.excerpt}</span>
            <span className="meta mt-auto">
              {formatDate(post.date, 'short')} · {post.readingTime} min read
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
