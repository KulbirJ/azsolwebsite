import type { Metadata } from 'next';
import { AUTHOR, SITE_NAME } from '@/lib/site';

interface PageMetadata {
  title: string;
  description: string;
  /** Path with a trailing slash, such as /services/. */
  path: string;
  /** Link preview image. Defaults to the generated site card. */
  image?: string;
  /** Publication date. Marks the page as an article. */
  published?: string;
}

/** Title, description, canonical address and link preview for one page. */
export function pageMetadata({ title, description, path, image, published }: PageMetadata): Metadata {
  const images = [image ?? '/og/site.png'];
  const shared = { title, description, url: path, siteName: SITE_NAME, locale: 'en_CA', images };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: published
      ? { ...shared, type: 'article', publishedTime: published, authors: [AUTHOR] }
      : { ...shared, type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
