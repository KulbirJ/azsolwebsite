import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageIntro from '@/components/PageIntro';
import PostGrid from '@/components/PostGrid';
import TopicNav from '@/components/TopicNav';
import { getAllPosts, getTopics, topicSlug } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';

interface PageProps {
  params: Promise<{ topic: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getTopics().map(({ slug }) => ({ topic: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = getTopics().find((item) => item.slug === slug);
  if (!topic) return {};

  return pageMetadata({
    title: `${topic.name} articles`,
    description: `Articles by Kulbir Jaglan on ${topic.name}.`,
    path: `/blog/topic/${slug}/`,
  });
}

export default async function TopicPage({ params }: PageProps) {
  const { topic: slug } = await params;
  const topics = getTopics();
  const topic = topics.find((item) => item.slug === slug);
  if (!topic) notFound();

  const posts = getAllPosts();

  return (
    <>
      <PageIntro title={topic.name}>
        <p>
          {topic.count} {topic.count === 1 ? 'article' : 'articles'} on this topic.
        </p>
      </PageIntro>
      <div className="page">
        <TopicNav topics={topics} total={posts.length} current={slug} />
        <div className="mt-6">
          <PostGrid posts={posts.filter((post) => post.topic && topicSlug(post.topic) === slug)} headingLevel="h2" />
        </div>
      </div>
    </>
  );
}
