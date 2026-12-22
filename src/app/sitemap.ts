import type { MetadataRoute } from 'next';
import { getAllPosts, getTopics } from '@/lib/blog';
import { getAllProducts } from '@/lib/products';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/blog/', '/products/', '/services/', '/about/'].map((path) => ({ url: SITE_URL + path }));
  const topics = getTopics().map(({ slug }) => ({ url: `${SITE_URL}/blog/topic/${slug}/` }));
  const posts = getAllPosts().map(({ slug, date }) => ({
    url: `${SITE_URL}/blog/${slug}/`,
    lastModified: new Date(date),
  }));
  const tools = getAllProducts().map(({ slug, date }) => ({
    url: `${SITE_URL}/products/${slug}/`,
    lastModified: new Date(date),
  }));

  return [...pages, ...topics, ...posts, ...tools];
}
