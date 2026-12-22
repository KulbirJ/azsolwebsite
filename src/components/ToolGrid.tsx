import Link from 'next/link';
import type { Product } from '@/lib/products';

export default function ToolGrid({ tools, headingLevel = 'h3' }: { tools: Product[]; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;

  return (
    <ul className="ruled md:grid-cols-2">
      {tools.map((tool) => (
        <li key={tool.slug} className="flex">
          <Link
            href={`/products/${tool.slug}/`}
            className="group flex w-full flex-col p-6 transition-colors hover:bg-panel focus-visible:-outline-offset-2 md:p-8"
          >
            {tool.tag && <span className="meta text-topic">{tool.tag}</span>}
            <Heading className="mt-3 text-2xl font-semibold leading-snug tracking-tight group-hover:text-accent">
              {tool.title}
            </Heading>
            <span className="mb-6 mt-3 leading-relaxed text-ink-soft">{tool.excerpt}</span>
            <span className="meta mt-auto">
              {[tool.language, tool.license && `${tool.license} licence`].filter(Boolean).join(' · ')}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
