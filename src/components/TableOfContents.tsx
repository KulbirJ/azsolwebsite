'use client';

import { useEffect, useRef, useState } from 'react';
import type { Heading } from '@/lib/headings';

function ContentsList({
  headings,
  active,
  onSelect,
}: {
  headings: Heading[];
  active: string | null;
  onSelect?: () => void;
}) {
  return (
    <ol className="mt-3">
      {headings.map(({ id, text }, index) => (
        <li key={id}>
          <a
            href={`#${id}`}
            onClick={onSelect}
            aria-current={active === id ? 'location' : undefined}
            className="flex gap-3 py-2 text-[15px] leading-snug text-ink-soft hover:text-accent aria-[current]:font-semibold aria-[current]:text-accent"
          >
            <span className="meta pt-px" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            {text}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string | null>(null);
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    // The current section is the last heading that has passed the upper part of the screen.
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const { id } of headings) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [headings]);

  const closeDetails = () => {
    if (details.current) details.current.open = false;
  };

  return (
    <>
      <details ref={details} className="group border-b border-rule lg:hidden">
        <summary className="page meta flex min-h-12 cursor-pointer list-none items-center justify-between text-sm [&::-webkit-details-marker]:hidden">
          Contents
          <span className="flex items-center gap-2">
            {headings.length} sections
            <span className="transition-transform group-open:rotate-180" aria-hidden="true">
              ▾
            </span>
          </span>
        </summary>
        <nav aria-label="Contents" className="page pb-5">
          <ContentsList headings={headings} active={active} onSelect={closeDetails} />
        </nav>
      </details>

      <nav
        aria-label="Contents"
        className="sticky top-16 hidden max-h-[calc(100vh-4rem)] overflow-y-auto py-12 pr-7 lg:block"
      >
        <p className="meta">Contents</p>
        <ContentsList headings={headings} active={active} />
      </nav>
    </>
  );
}
