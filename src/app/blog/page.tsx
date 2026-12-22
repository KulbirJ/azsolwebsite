import PageIntro from '@/components/PageIntro';
import PostGrid from '@/components/PostGrid';
import TopicNav from '@/components/TopicNav';
import { getAllPosts, getTopics } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Writing',
  description: 'Articles by Kulbir Jaglan on identity, AI security and infrastructure.',
  path: '/blog/',
});

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageIntro title="Writing">
        <p>Notes from real architecture work: what broke, why it broke, and what to build instead.</p>
      </PageIntro>
      <div className="page">
        <TopicNav topics={getTopics()} total={posts.length} />
        <div className="mt-6">
          <PostGrid posts={posts} headingLevel="h2" />
        </div>
      </div>
    </>
  );
}
