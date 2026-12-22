import type { ReactNode } from 'react';

export default function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="page pb-9 pt-12 md:pb-12 md:pt-16">
      <h1 className="text-[2.4rem] font-semibold leading-[1.06] tracking-[-0.03em] md:text-[3.4rem]">{title}</h1>
      <div className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink-soft">{children}</div>
    </div>
  );
}
