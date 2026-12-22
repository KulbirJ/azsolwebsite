import type { Metadata } from 'next';
import Link from 'next/link';
import ContactBand from '@/components/ContactBand';
import PostGrid from '@/components/PostGrid';
import ToolGrid from '@/components/ToolGrid';
import { getAllPosts } from '@/lib/blog';
import { getImageSize } from '@/lib/images';
import { pageMetadata } from '@/lib/metadata';
import { getAllProducts } from '@/lib/products';
import { services } from '@/lib/services';
import { AUTHOR } from '@/lib/site';

const title = `${AUTHOR} | Security architecture and consulting`;

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description:
      'Kulbir Jaglan is a cybersecurity consultant who writes about identity, cloud and AI security, and builds open-source security tools.',
    path: '/',
  }),
  title: { absolute: title },
};

const RECENT_COUNT = 6;

function SectionHeading({ title, href, link }: { title: string; href: string; link: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h2 className="text-[1.7rem] font-semibold tracking-tight">{title}</h2>
      <Link href={href} className="py-2 text-accent underline-offset-4 hover:underline">
        {link}
      </Link>
    </div>
  );
}

export default function Home() {
  const [latest, ...older] = getAllPosts();
  const postCount = older.length + 1;

  return (
    <>
      <section className="border-b border-rule">
        <div className="page grid gap-7 py-9 md:grid-cols-[1fr_250px] md:items-end md:gap-14 md:py-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/branding/kulbir-jaglan.webp"
            alt="Kulbir Jaglan"
            width={500}
            height={580}
            fetchPriority="high"
            className="h-auto w-24 md:order-2 md:w-full"
          />
          <div>
            <h1 className="max-w-[17ch] text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[3.6rem]">
              Security architecture from someone who still builds.
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink-soft md:text-xl md:leading-relaxed">
              I&apos;m Kulbir Jaglan, a cybersecurity consultant. I write about identity, cloud and AI security, and I
              publish the tools I build along the way.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/blog/" className="button">
                Read the writing
              </Link>
              <Link href="/services/" className="button-quiet">
                See consulting services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {latest && (
        <section aria-label="Latest article" className="page mt-10">
          <div className={`grid bg-panel ${latest.image ? 'md:grid-cols-[1.1fr_1fr]' : ''}`}>
            {latest.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={latest.image}
                alt=""
                {...getImageSize(latest.image)}
                className="h-auto w-full md:h-full md:object-cover"
              />
            )}
            <div className="flex flex-col items-start justify-center p-6 md:p-9">
              <p className="meta">Latest · {latest.readingTime} min read</p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight md:text-[1.8rem]">
                {latest.title}
              </h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{latest.excerpt}</p>
              <Link href={`/blog/${latest.slug}/`} className="button mt-6">
                Read article
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="page mt-16">
        <SectionHeading title="Recent writing" href="/blog/" link={`All ${postCount} articles`} />
        <PostGrid posts={older.slice(0, RECENT_COUNT)} />
      </section>

      <section className="page mt-16">
        <SectionHeading title="Open-source tools" href="/products/" link="About the tools" />
        <ToolGrid tools={getAllProducts().slice(0, 2)} />
      </section>

      <section className="page mt-16">
        <SectionHeading title="Consulting" href="/services/" link="What each service covers" />
        <ul className="grid gap-x-12 border-t border-rule sm:grid-cols-2">
          {services.map(({ id, title }) => (
            <li key={id} className="border-b border-rule">
              <Link href={`/services/#${id}`} className="block py-4 text-lg hover:text-accent">
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactBand />
    </>
  );
}
