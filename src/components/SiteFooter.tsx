import Link from 'next/link';
import { COMPANY, GITHUB_URL, LINKEDIN_URL, NAV_LINKS } from '@/lib/site';

export default function SiteFooter() {
  const linkClass = 'inline-block py-1.5 text-ink-soft underline-offset-4 hover:text-accent hover:underline';

  return (
    <footer className="mt-20 border-t border-rule">
      <div className="page flex flex-col gap-6 py-10 text-[15px] md:flex-row md:items-center md:justify-between">
        <p className="text-ink-faint">
          &copy; {new Date().getFullYear()} {COMPANY}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={GITHUB_URL} className={linkClass}>
                GitHub
              </a>
            </li>
            <li>
              <a href={LINKEDIN_URL} className={linkClass}>
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
