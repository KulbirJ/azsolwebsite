import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import PostGrid from '@/components/PostGrid';
import { getAllPosts } from '@/lib/blog';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <PageIntro title="Page not found">
        <p>
          The page may have moved, or the link may have a typo. Try the{' '}
          <Link href="/blog/" className="text-accent underline underline-offset-4">
            full list of articles
          </Link>{' '}
          or one of these.
        </p>
      </PageIntro>
      <div className="page">
        <PostGrid posts={getAllPosts().slice(0, 3)} headingLevel="h2" />
      </div>
    </>
  );
}
