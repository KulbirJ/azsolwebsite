import { LINKEDIN_URL } from '@/lib/site';

export default function ContactBand() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="page no-print mt-16">
      <div className="flex flex-col gap-6 bg-panel p-7 md:flex-row md:items-center md:justify-between md:gap-12 md:p-10">
        <div>
          <h2 id="contact-heading" className="text-2xl font-semibold tracking-tight">
            Working on something like this?
          </h2>
          <p className="mt-2 max-w-[58ch] leading-relaxed text-ink-soft">
            Tell me what you&apos;re building or what&apos;s worrying you. LinkedIn is the best way to reach me.
          </p>
        </div>
        <a href={LINKEDIN_URL} className="button shrink-0 self-start md:self-auto">
          Message me on LinkedIn
        </a>
      </div>
    </section>
  );
}
