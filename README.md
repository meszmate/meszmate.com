# meszmate.com

Personal site and blog for Matthew Meszaros ([@meszmatew](https://x.com/meszmatew)).

Astro 5 · Tailwind CSS v4 · MDX · fully static, and it ships no JavaScript
bundles. The only script on the page is a few inline lines for the theme.

The home page is a single card that fits one screen: image panel on the left,
identity, contact link and latest posts on the right. There is no site header:
the blog pages use a plain back link, and the theme toggle floats top-right.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static output in dist/
pnpm preview    # serve the built site
pnpm typecheck  # astro check
```

## Writing a post

```bash
pnpm new "Why terminals are hard"
```

That writes `content/blog/why-terminals-are-hard.mdx` with today's date and
valid frontmatter, marked `draft: true` so it stays out of the build until
you're ready. Or write the file by hand: the filename is the slug.

```mdx
---
title: "Post title"
summary: "One or two sentences. Shown on the index and in RSS."
date: "2026-07-27"
tags: ["zig", "tui"]
draft: false
---

Markdown body. Fenced code blocks get Shiki highlighting with warm
light/dark themes. GFM tables, footnotes and task lists all work.

<Note>Callout box, styled in the accent colour.</Note>
```

- Frontmatter is validated by a Zod schema in `src/content.config.ts`, so a
  typo fails the build instead of shipping silently.
- `draft: true` hides the post in `pnpm build` but keeps it in `pnpm dev`.
- Reading time is computed from the body, so don't set it.
- Everything downstream is automatic: the index, `/feed.xml`, the sitemap,
  prev/next links, and `BlogPosting` JSON-LD.

To use a component other than `<Note>` in a post, add it to the `components`
prop in `src/pages/blog/[slug].astro`.

## Editing the site content

Almost everything that isn't a post lives in `src/lib/site.ts`: name, role,
tagline, social links, the DM deep link, and the products list. No component
edits needed to update those.

`dmUrl` uses the numeric X account id, not the handle, so it opens a DM compose
window directly instead of the profile page.

## Theming

The warm palette is a single block of CSS custom properties at the top of
`src/styles/globals.css` (`:root` for light, `.dark` for dark). Components only
reference the semantic tokens (`--bg`, `--accent`, `--text-muted`, …), so
changing those two blocks rethemes the whole site.

Fonts are self-hosted via Fontsource: **Geist Variable** (UI), **Geist Mono
Variable** (code and labels), **Instrument Serif** (display headings).

## Feeds

`/feed.xml` is a full RSS feed of every published post, linked from `<head>` on
every page so readers autodiscover it, and from the bottom of `/blog`. Add a
post and it appears in the feed and the sitemap on the next build. Nothing to
maintain by hand.

## Social card

One image for the whole site: `public/og.jpg`, a 1200×630 crop of the banner.
Regenerate it after changing the banner with:

```bash
node -e "require('sharp')('src/assets/banner.jpg').resize(1200,630,{fit:'cover',position:require('sharp').strategy.attention}).jpeg({quality:88,mozjpeg:true}).toFile('public/og.jpg')"
```

Any page can override it by passing `image` to `BaseLayout`.

## Assets

`src/assets/banner.jpg` and `src/assets/avatar.jpg` are the X header and profile
picture from [@meszmatew](https://x.com/meszmatew). Astro emits responsive WebP
from them at build time.

## Deploy

Static `dist/`. Vercel, Netlify and Cloudflare Pages all pick it up with no
configuration. `site` in `astro.config.mjs` drives every absolute URL
(canonicals, OG, RSS, sitemap), so point it at the production domain.
