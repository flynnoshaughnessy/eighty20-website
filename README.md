# Eighty20 Works — marketing site

Landing page (`/`), free 80/20 snapshot questionnaire (`/snapshot`), and a privacy stub (`/privacy`).
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · deploys to Netlify.

## Run locally

Requires Node 20.9+ (tested on Node 24).

```bash
npm install
cp .env.example .env.local   # optional — leave GHL_WEBHOOK_URL empty to log leads to the console
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

Without `GHL_WEBHOOK_URL`, every snapshot submission is printed in the terminal running the server
(`[lead] GHL_WEBHOOK_URL not set — logging payload instead`) and the form still shows success.

## Deploy to Netlify

Build settings live in `netlify.toml` (build command, Node 24). Netlify detects Next.js and applies
its Next.js adapter automatically, so there's no plugin to install.

1. Push this folder to a GitHub repo (private is fine).
2. In Netlify: **Add new project → Import an existing project → GitHub**, pick the repo.
   The build settings are read from `netlify.toml`, so leave them as they appear.
3. Before the first deploy (or under **Project configuration → Environment variables** afterwards),
   add `GHL_WEBHOOK_URL`. Leave it out for now if GHL isn't set up yet; leads are then only logged
   (see **Logs → Functions** in Netlify).
4. Deploy. You get a `*.netlify.app` URL to check on any device.
5. **Domain management → Add a domain**: add `eighty20works.com` and follow the DNS instructions.
   Netlify issues the HTTPS certificate automatically.

Every push to the main branch redeploys. Pull requests get their own preview URLs.

To test Netlify's build locally: `npx netlify-cli build --offline`.

### Vercel instead

Also works with no config: import the repo in Vercel, add `GHL_WEBHOOK_URL`, deploy, add the domain.
Vercel's free Hobby plan is for non-commercial use, so a business site belongs on Pro.

## Connect GoHighLevel

1. In GHL: **Automation → Workflows → Create workflow → Trigger: Inbound Webhook**. Copy the URL.
2. Set it as `GHL_WEBHOOK_URL` (locally in `.env.local`, in Netlify as above). It is read only in
   `app/api/lead/route.ts` on the server and never sent to the browser.
3. Submit a test snapshot, then in the trigger click **Fetch sample requests** and map fields
   (`first_name`, `email`, `practice_name`, `practice_type`, `priority`, `capacity`, `pain_points`,
   `tools`, `snapshot_headline`, `opportunity_1..3`, `utm_*`, …) to contact fields / custom fields.
4. Add the workflow steps: create/update contact, tag (e.g. `snapshot-{practice_type}`), and the
   results email. The full `answers` and `result` objects are also in the payload.

If GHL returns an error or times out (10s), the API responds 502 and the form shows its error state.

## Where things live

| What | File |
| --- | --- |
| Brand name, tagline, colors, domain, email, Calendly URL, logo files | `config/site.ts` |
| Landing-page copy | `content/landing.ts` |
| Case study + testimonial (`enabled: false`) | `content/proof.ts` |
| Questions, options, tool lists, "clients/patients" wording | `content/questions.ts` |
| Opportunity copy, rule tables, headlines | `content/opportunities.ts` |
| Results-screen + email form copy | `content/results.ts` |
| Snapshot engine (pure function) | `lib/snapshot.ts` |
| Analytics stub `track()` | `lib/track.ts` |
| UTM capture (sessionStorage) | `lib/utm.ts`, `components/UtmCapture.tsx` |
| Lead validation + GHL payload | `lib/lead.ts`, `app/api/lead/route.ts` |
| Favicon / Apple icon / OG image (generated from the logo files) | `app/icon.tsx`, `app/apple-icon.tsx`, `app/opengraph-image.tsx` |

Brand colors in `config/site.ts` are injected as CSS variables, so Tailwind classes like
`bg-ink`, `text-accent`, `bg-mist` follow the config automatically.

## How the snapshot works

```
Q1 practice ─► Q2 priority ─┬─ growth ─► Q3 capacity ───────────────► Q4 tools ─► Q5 notes ─► results
                            ├─ ops ────► Q3 time-loss (max 3) ───────► Q4 …
                            └─ both ───► Q3 capacity ─► Q3b time-loss ► Q4 …
```

`/snapshot?practice=law|chiro|dental` preselects Q1 and starts at Q2. Answers live only in React state.

`computeSnapshot(answers)` in `lib/snapshot.ts` returns a headline + exactly 3 opportunities:

1. **Capacity first**: growth or both, and "close to capacity", puts *Free up capacity before adding demand* in slot 1.
2. **Pain points**: time-loss picks map to opportunities via `painMap`, in the order picked.
3. **Growth**: growth/both add `growthMap[practice][capacity]` (interleaved with pain points for "both").
4. **Fallbacks**: `fallbacks[practice][priority]` fill any empty slots.
5. **Foundations**: no tools or "Not sure" reserves slot 3 for *marketing foundations*.
6. **Tool notes**: a known tool (Clio, Dentrix, Jane, Weave, …) adds "Works with your X, we integrate rather than replace" to the first opportunity that fits it.

The API route recomputes the result server-side so the CRM always gets a trustworthy version.
To add an LLM narrative later, write an async step that returns `{ ...result, narrative }`;
the results screen already renders `narrative` when it's present.

## Analytics

Every event goes through `track(event, props)` in `lib/track.ts` (currently `console.log`):
`hero_cta_click`, `snapshot_step_view`, `snapshot_step_answer`, `snapshot_complete`,
`lead_submit` (success/fail), `calendly_click` (location: hero / nav / results / footer / closing).
Swap the body of `track()` for `window.plausible?.(event, { props })` or `window.gtag?.("event", event, props)`.
