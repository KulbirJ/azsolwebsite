import Link from 'next/link';
import ContactBand from '@/components/ContactBand';
import PageIntro from '@/components/PageIntro';
import { pageMetadata } from '@/lib/metadata';
import { services } from '@/lib/services';

export const metadata = pageMetadata({
  title: 'Consulting services',
  description:
    'Cybersecurity consulting in risk management, security architecture, multi-cloud design, posture and vulnerability management, and program development.',
  path: '/services/',
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Consulting services">
        <p>Six kinds of work, each starting from a problem you may recognize.</p>
      </PageIntro>

      <div className="page">
        {services.map(({ id, title, problem, work, related }) => (
          <section
            key={id}
            id={id}
            className="grid gap-x-14 gap-y-4 border-t border-rule py-9 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          >
            <h2 className="text-2xl font-semibold leading-tight tracking-tight">{title}</h2>
            <div className="max-w-[64ch]">
              <p className="text-xl font-medium leading-snug">{problem}</p>
              <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{work}</p>
              {related && (
                <p className="mt-4 text-ink-faint">
                  Related:{' '}
                  <Link href={related.href} className="text-accent underline underline-offset-4 hover:text-accent-strong">
                    {related.label}
                  </Link>
                </p>
              )}
            </div>
          </section>
        ))}
      </div>

      <ContactBand />
    </>
  );
}
