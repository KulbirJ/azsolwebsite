import Link from 'next/link';
import type { Topic } from '@/lib/blog';

interface TopicNavProps {
  topics: Topic[];
  total: number;
  /** Slug of the topic being viewed. Leave out on the full list. */
  current?: string;
}

export default function TopicNav({ topics, total, current }: TopicNavProps) {
  const links = [
    { name: 'All', href: '/blog/', count: total, active: !current },
    ...topics.map((topic) => ({
      name: topic.name,
      href: `/blog/topic/${topic.slug}/`,
      count: topic.count,
      active: topic.slug === current,
    })),
  ];

  return (
    <nav aria-label="Topics">
      <ul className="flex flex-wrap gap-2.5">
        {links.map(({ name, href, count, active }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? 'page' : undefined}
              className="inline-flex min-h-11 items-center gap-2 border border-rule px-4 text-[15px] text-ink-soft transition-colors hover:border-accent hover:text-accent aria-[current]:border-ink aria-[current]:bg-ink aria-[current]:text-paper"
            >
              {name} <span className="opacity-80">{count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
