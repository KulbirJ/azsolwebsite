import fs from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getAllPosts } from '@/lib/blog';
import { getAllProducts } from '@/lib/products';
import { AUTHOR, SITE_NAME } from '@/lib/site';

// Link preview cards, written to /og/<name>.png at build time. Pages with
// their own cover image use that instead.
export const dynamic = 'force-static';
export const dynamicParams = false;

interface Card {
  title: string;
  label: string;
}

function getCards(): Map<string, Card> {
  return new Map([
    ['site.png', { title: 'Security architecture from someone who still builds.', label: 'azsol.ca' }],
    ...getAllPosts().map((post): [string, Card] => [
      `${post.slug}.png`,
      { title: post.title, label: post.topic ?? 'Writing' },
    ]),
    ...getAllProducts().map((tool): [string, Card] => [
      `${tool.slug}.png`,
      { title: tool.title, label: 'Open-source tool' },
    ]),
  ]);
}

export function generateStaticParams() {
  return [...getCards().keys()].map((card) => ({ card }));
}

const font = (file: string) => fs.readFile(path.join(process.cwd(), 'src', 'assets', 'fonts', file));

export async function GET(_request: Request, { params }: { params: Promise<{ card: string }> }) {
  const { card: name } = await params;
  const card = getCards().get(name);
  if (!card) return new Response('Not found', { status: 404 });

  const [regular, semibold] = await Promise.all([font('Geist-Regular.ttf'), font('Geist-SemiBold.ttf')]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#0d1524',
          color: '#f1f5fb',
          fontFamily: 'Geist',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 34, fontWeight: 600 }}>
          <svg width="46" height="54" viewBox="0 0 22 26" fill="none" stroke="#7db4ff" strokeWidth="2">
            <path d="M11 1.5 20.5 5v9c0 5-4 8.5-9.5 10.5C5.5 22.5 1.5 19 1.5 14V5z" />
            <path d="M6.5 17 11 7l4.5 10M8.3 13.5h5.4" />
          </svg>
          {SITE_NAME}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: card.title.length > 75 ? 56 : 70,
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: '-0.025em',
          }}
        >
          {card.title}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30, color: '#c0cad9' }}>
          <span>{AUTHOR}</span>
          <span style={{ color: '#5fd3c4' }}>{card.label}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Geist', data: regular, weight: 400 },
        { name: 'Geist', data: semibold, weight: 600 },
      ],
    },
  );
}
