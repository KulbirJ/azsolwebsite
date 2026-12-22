import ContactBand from '@/components/ContactBand';
import PageIntro from '@/components/PageIntro';
import { pageMetadata } from '@/lib/metadata';
import { GITHUB_URL, LINKEDIN_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'About Kulbir Jaglan',
  description:
    'Kulbir Jaglan is a security architect with a background in cybersecurity and cloud engineering across Azure, AWS and Oracle Cloud.',
  path: '/about/',
});

export default function AboutPage() {
  const linkClass = 'text-accent underline underline-offset-4 hover:text-accent-strong';

  return (
    <>
      <PageIntro title="About Kulbir Jaglan">
        <p>I like to bridge the gap between high-level security and actual engineering.</p>
      </PageIntro>

      <div className="page grid gap-10 md:grid-cols-[minmax(0,1fr)_300px] md:gap-16">
        <div className="max-w-[66ch] space-y-5 text-lg leading-relaxed text-ink-soft">
          <p>
            I spend my days as a Security Architect, but I&apos;ve never lost the &quot;builder&quot; itch: the kind of
            curiosity that makes me want to see exactly how a system works under the hood.
          </p>
          <p>
            My background is a mix of cybersecurity and cloud engineering, and I&apos;ve spent a lot of time deploying AI
            solutions across Azure, AWS and Oracle Cloud. For me, it&apos;s not just about making a tool work. It&apos;s
            about making sure it&apos;s secure, scalable and worth the resources put into it.
          </p>
          <p>
            My daily role focuses on the big picture, which doesn&apos;t always leave space to experiment with every
            niche tool or idea I come across. That&apos;s why I write here. It&apos;s a place to document the projects
            I&apos;m tinkering with, the logic behind the things I build, and the lessons I learn along the way.
          </p>
          <p>I hope you find something here that helps with your own projects.</p>
          <p>
            You can also find me on{' '}
            <a href={GITHUB_URL} className={linkClass}>
              GitHub
            </a>{' '}
            and{' '}
            <a href={LINKEDIN_URL} className={linkClass}>
              LinkedIn
            </a>
            .
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/branding/kulbir-jaglan.webp"
          alt="Kulbir Jaglan"
          width={500}
          height={580}
          className="h-auto w-full max-w-[300px] self-start"
        />
      </div>

      <ContactBand />
    </>
  );
}
