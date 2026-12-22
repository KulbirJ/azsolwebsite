import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleLayout from '@/components/ArticleLayout';
import ContactBand from '@/components/ContactBand';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { getAllProducts, getProductBySlug } from '@/lib/products';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProducts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getProductBySlug(slug);
  if (!tool) return {};

  return pageMetadata({
    title: tool.title,
    description: tool.excerpt,
    path: `/products/${slug}/`,
    image: tool.image ?? `/og/${slug}.png`,
  });
}

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getProductBySlug(slug);
  if (!tool) notFound();

  const details = [
    { label: 'Published', value: <time dateTime={tool.date}>{formatDate(tool.date)}</time> },
    ...(tool.language ? [{ label: 'Language', value: tool.language }] : []),
    ...(tool.license ? [{ label: 'Licence', value: tool.license }] : []),
  ];

  return (
    <>
      <ArticleLayout
        kicker={
          <>
            Open-source tool
            {tool.tag && <span className="text-topic"> · {tool.tag}</span>}
          </>
        }
        title={tool.title}
        summary={tool.excerpt}
        details={details}
        actions={
          tool.github && (
            <a href={tool.github} className="button">
              View on GitHub
            </a>
          )
        }
        stats={tool.stats}
        content={tool.content}
      >
        <p className="no-print mt-14 border-t border-rule pt-8">
          <Link href="/products/" className="font-medium text-accent underline underline-offset-4">
            All open-source tools
          </Link>
        </p>
      </ArticleLayout>
      <ContactBand />
    </>
  );
}
