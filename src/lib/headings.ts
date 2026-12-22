import GithubSlugger from 'github-slugger';

export interface Heading {
  id: string;
  text: string;
}

/**
 * Second-level headings of a Markdown document, for the contents list.
 * Ids come from github-slugger, the same slugger rehype-slug uses when the
 * article renders. Every heading is slugged, so repeated titles are numbered
 * the same way in both places.
 */
export function getHeadings(markdown: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let fence: string | null = null;

  for (const line of markdown.split('\n')) {
    const marker = line.match(/^\s{0,3}(```+|~~~+)/)?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker.startsWith(fence)) fence = null;
      continue;
    }
    if (fence) continue;

    const match = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!match) continue;

    const text = match[2]
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*`]|\\(?=[^\w\s])/g, '')
      .trim();
    const id = slugger.slug(text);
    if (match[1].length === 2) headings.push({ id, text });
  }

  return headings;
}
