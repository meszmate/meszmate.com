# meszmate.com

Personal site for Matthew Meszaros ([@meszmatew](https://x.com/meszmatew)).

Astro 5 · Tailwind CSS v4 · fully static, and it ships no JavaScript bundles.
The only script on the page is a few inline lines for the theme.

The whole site is a single card that fits one screen: image panel on the left,
identity, contact link and products on the right. There is no site header; the
theme toggle floats top-right.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static output in dist/
pnpm preview    # serve the built site
pnpm typecheck  # astro check
```

pnpm is the package manager for this repo — there is no npm lockfile.

## Editing the site content

Almost everything lives in `src/lib/site.ts`: name, role, tagline, social
links, the DM deep link, and the products list. No component edits needed to
update those.

`dmUrl` uses the numeric X account id, not the handle, so it opens a DM compose
window directly instead of the profile page.

## Theming

The warm palette is a single block of CSS custom properties at the top of
`src/styles/globals.css` (`:root` for light, `.dark` for dark). Components only
reference the semantic tokens (`--bg`, `--accent`, `--text-muted`, …), so
changing those two blocks rethemes the whole site.

Fonts are self-hosted via Fontsource: **Geist Variable** (UI), **Geist Mono
Variable** (code and labels), **Instrument Serif** (display headings).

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

Static `dist/`. Cloudflare Pages, Vercel and Netlify all pick it up with no
configuration — build command `pnpm build`, output directory `dist`. `site` in
`astro.config.mjs` drives every absolute URL (canonicals, OG, sitemap), so
point it at the production domain.
