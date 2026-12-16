/**
 * EVX Advisory site settings. Change brand-level values here, not in components.
 */
export const evx = {
  name: "EVX Advisory",
  title: "EVX Advisory | Practice automation",
  description:
    "EVX Advisory automates intake, scheduling and follow-up for independent practices, so more inquiries turn into appointments. Fixed-fee audits, plans and builds. Book a free 30-minute call.",
  bookingUrl: "https://calendly.com/flynn-oshaughnessy/30min",

  /**
   * Confirmed production URL (no trailing slash). Used for canonical, Open Graph,
   * sitemap and structured data. Leave null until the domain is confirmed: those
   * tags are then left out and share images resolve against the Netlify deploy URL.
   */
  productionUrl: null as string | null,
} as const;

/** Base URL for resolving absolute metadata URLs (share images). */
export function metadataBase(): URL | undefined {
  const url =
    evx.productionUrl ??
    // Netlify build variables: the deploy's own URL on previews, the site URL on production.
    process.env.DEPLOY_PRIME_URL ??
    process.env.URL;
  return url ? new URL(url) : undefined;
}
