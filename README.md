# EVX Advisory website

Single-page marketing site for EVX Advisory. Next.js 16 (App Router), TypeScript, plain CSS. Deploys to Netlify.
The design is approved and ported from the handoff package; keep it visually identical unless the design changes.

## Run locally

Requires Node 20.9+ (tested on Node 22 and 24).

```bash
npm install
npm run dev     # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

## Where things live

| What | File |
| --- | --- |
| Name, page title, meta description, booking URL, **production URL** | `config/evx.ts` |
| Package prices, terms and FAQ answers | `content/evx.tsx` |
| Page markup (section order and copy) | `app/page.tsx` |
| Styles (ported verbatim from the handoff; additions are marked) | `app/evx.css` |
| Hero animation (locked, do not change the draw function) | `components/evx/HeroCanvas.tsx` |
| Header and mobile menu (Escape closes) | `components/evx/Header.tsx` |
| Scroll reveals below the hero | `components/evx/Reveal.tsx` |
| Logo lockup | `components/evx/Wordmark.tsx` |
| Favicon, Apple icon, share image | `app/icon.svg`, `app/apple-icon.png`, `app/opengraph-image.png`, `app/twitter-image.png` |
| Portrait (AVIF/WebP/JPEG at 480–1200px) and background artwork | `public/assets/` |
| Security and cache headers | `netlify.toml` |

## Production URL

`productionUrl` in `config/evx.ts` is `null` until the domain is confirmed. While it is null, the canonical tag,
`og:url`, sitemap entry and structured data are left out, and share images resolve against Netlify's deploy URL.
Set it (for example `"https://evxadvisory.com"`, no trailing slash) once the domain points at Netlify.

## Replacing the portrait

Export the new photo at 1200×1800 or larger, then regenerate the 480/720/960/1200px AVIF, WebP and JPEG files in
`public/assets/` with the same names (for example with `sharp`). The crop comes from CSS (`object-position: center 35%`).

## Deploy to Netlify

Build settings live in `netlify.toml`. Netlify detects Next.js automatically. Pull requests get deploy previews;
every push to `main` redeploys production. Add the domain under **Domain management** in Netlify.
