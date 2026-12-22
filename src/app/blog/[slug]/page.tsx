import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleLayout from '@/components/ArticleLayout';
import ContactBand from '@/components/ContactBand';
import { getAllPosts, getPostBySlug, getRelatedPosts, getSeries, topicSlug } from '@/lib/blog';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { AUTHOR, SITE_URL } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}/`,
    image: post.image ?? `/og/${slug}.png`,
    published: post.date,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const series = post.series ? getSeries(post.series) : [];
  const related = getRelatedPosts(post);
  const linkClass = 'font-medium text-accent underline underline-offset-4 hover:text-accent-strong';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Person', name: AUTHOR, url: `${SITE_URL}/about/` },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}/`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ArticleLayout
        kicker={
          <>
            No. {String(post.number).padStart(2, '0')}
            {post.topic && (
              <>
                {' · '}
                <Link
                  href={`/blog/topic/${topicSlug(post.topic)}/`}
                  className="text-topic underline-offset-4 hover:underline"
                >
                  {post.topic}
                </Link>
              </>
            )}
          </>
        }
        title={post.title}
        summary={post.excerpt}
        details={[
          { label: 'Author', value: AUTHOR },
          { label: 'Published', value: <time dateTime={post.date}>{formatDate(post.date)}</time> },
          { label: 'Reading time', value: `${post.readingTime} min` },
        ]}
        stats={post.stats}
        content={post.content}
      >
        <footer className="no-print mt-14 space-y-10 border-t border-rule pt-9">
          {series.length > 1 && (
            <section aria-labelledby="series-heading">
              <h2 id="series-heading" className="text-xl font-semibold tracking-tight">
                {post.series} series
              </h2>
              <ol className="mt-3 list-decimal space-y-2.5 pl-6 marker:text-ink-faint">
                {series.map((item) => (
                  <li key={item.slug} className="pl-1">
                    {item.slug === slug ? (
                      <span className="text-ink-faint">{item.title} (this article)</span>
                    ) : (
                      <Link href={`/blog/${item.slug}/`} className={linkClass}>
                        {item.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {related.length > 0 && (
            <section aria-labelledby="related-heading">
              <h2 id="related-heading" className="text-xl font-semibold tracking-tight">
                Read next
              </h2>
              <ul className="mt-3 space-y-2.5">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/blog/${item.slug}/`} className={linkClass}>
                      {item.title}
                    </Link>{' '}
                    <span className="meta whitespace-nowrap">{item.readingTime} min</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="max-w-[62ch] leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">{AUTHOR}</strong> is a cybersecurity consultant working across
            security architecture, identity and cloud.{' '}
            <Link href="/about/" className={linkClass}>
              More about me
            </Link>
          </p>
        </footer>
      </ArticleLayout>
      <ContactBand />
    </>
  );
}
