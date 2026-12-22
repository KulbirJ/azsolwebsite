# AZ Solutions

Next.js static site (App Router, static export) for azsol.ca, a cybersecurity consulting
site with a blog.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Writing a blog post

Add a Markdown file to `src/content/blog/<slug>.md` with frontmatter:

```md
---
title: "Post title"
date: "2026-07-08T00:00:00.000Z"
excerpt: "One or two sentence summary. Shown on cards, under the title and in link previews."
topic: "Identity"
---
Post body in Markdown goes here.

## Second-level headings fill the contents list

> Blockquotes render as styled pullquotes.
```

Optional frontmatter:

- `topic`: groups the post on the Writing page. Current topics are Identity, AI security and
  Infrastructure. A new name creates a new topic page.
- `series`: posts with the same series name link to each other at the end of the article.
- `image`: a cover used on the home page and in link previews. It isn't shown in the article.
  Without one, a preview card with the title is generated at build time.
- `stats`: a key-number band at the top of the post:

```yaml
stats:
  - value: "47 days"
    label: "Upcoming TLS cert lifespan"
  - value: "$100k+"
    label: "Annual cost at scale"
```

Article numbers come from publication order. Start section headings at `##`, because the title
is already the page's main heading. Describe every image in its alt text.

Images referenced in posts should live under `public/uploads/`. The redrawn diagrams are plain SVG
files in `public/diagrams/`.

## Tools and services

Tools live in `src/content/products/` and keep their `/products/` addresses. Services are listed in
`src/lib/services.ts`. Site-wide links, including the contact link, are in `src/lib/site.ts`.

## Colours

Light and dark colours are defined once, at the top of `src/app/globals.css`. The site follows the
visitor's device setting until they use the switch in the header.

## Build

```bash
npm run build
```

Produces a static export in `out/` (`output: 'export'` in `next.config.ts`).

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and
publishes `out/` to GitHub Pages. The custom domain (azsol.ca) is set via
`public/CNAME`, which GitHub Pages picks up automatically from the build output.
