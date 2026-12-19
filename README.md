# EVX Advisory website

Static single-page site. Edit `src/`, build to `dist/`, and Netlify publishes `dist/` (see `netlify.toml`).
Read `CLAUDE.md` before editing. The current approved design is Flynn's `EVX-Responsive-V57.html` (Dec 18, 2026),
which supersedes the section descriptions in CLAUDE.md: services are three carousels (Growth, Efficiency,
Intelligence) with illustrations and "Explore services" dialogs. `src/` is that file unpacked.

## Local preview

Node.js 20 or newer. No dependencies are needed to build or preview.

    npm run build      # src/ -> dist/
    npm run preview    # http://127.0.0.1:4173

Always rebuild after editing `src/`. New static files must be added to the allowlist in `scripts/build.cjs`.

## Browser checks

    npm install --no-save --package-lock=false playwright
    npx playwright install chromium
    npm test           # SITE_URL=<url> to test a deployed preview

## Notes

- `src/assets/flynn.png` and `src/assets/blazer.png` are the full-size originals. The site serves the
  WebP versions (`flynn.webp`, `blazer.webp`); regenerate those if an original changes.
- Canonical, `og:url` and `og:image` are left out of `src/index.html` until the production domain is
  confirmed. The share image is ready at `assets/social-card.png`.
- The approved reference (`reference/`) and QA captures (`qa/`) are kept out of git and out of the build.
- Pull requests get Netlify deploy previews. Merging to `main` deploys production.
