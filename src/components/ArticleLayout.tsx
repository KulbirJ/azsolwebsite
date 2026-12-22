import type { ReactNode } from 'react';
import Markdown from '@/components/Markdown';
import TableOfContents from '@/components/TableOfContents';
import type { BlogStat } from '@/lib/blog';
import { getHeadings } from '@/lib/headings';

interface ArticleLayoutProps {
  /** Short line above the title. */
  kicker: ReactNode;
  title: string;
  summary: string;
  details: { label: string; value: ReactNode }[];
  actions?: ReactNode;
  stats?: BlogStat[];
  content: string;
  /** Shown under the text, in the same column. */
  children?: ReactNode;
}

/** Reading layout shared by articles and tools. */
export default function ArticleLayout({
  kicker,
  title,
  summary,
  details,
  actions,
  stats,
  content,
  children,
}: ArticleLayoutProps) {
  return (
    <div className="mx-auto max-w-[1280px] lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:pl-14">
      <aside className="border-rule lg:border-r">
        <TableOfContents headings={getHeadings(content)} />
      </aside>

      <article className="min-w-0 px-5 pt-8 md:px-10 lg:px-16 lg:pt-12">
        <div className="max-w-[780px]">
          <header>
            <p className="meta">{kicker}</p>
            <h1 className="mt-4 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[3rem]">
              {title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft md:text-xl md:leading-relaxed">{summary}</p>
            <dl className="mt-7 flex flex-wrap gap-x-9 gap-y-4 border-y border-rule py-4">
              {details.map(({ label, value }) => (
                <div key={label}>
                  <dt className="meta">{label}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
            </dl>
            {actions && <div className="mt-7">{actions}</div>}
          </header>

          {stats && stats.length > 0 && (
            <dl className="mt-8 grid gap-x-6 gap-y-3 bg-panel p-6 sm:grid-cols-3">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-row-reverse items-baseline justify-end gap-4 sm:flex-col-reverse sm:items-start sm:gap-1"
                >
                  <dt className="text-[15px] leading-snug text-ink-soft">{label}</dt>
                  <dd className="w-28 shrink-0 text-2xl font-semibold tracking-tight text-accent sm:w-auto sm:text-3xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-9">
            <Markdown>{content}</Markdown>
          </div>

          {children}
        </div>
      </article>
    </div>
  );
}
