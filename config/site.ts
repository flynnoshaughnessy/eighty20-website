/**
 * Single source of truth for brand values.
 * Nothing brand-specific should be hardcoded anywhere else — if the name,
 * colors, or links change, change them here.
 */

export type LogoAsset = {
  src: string;
  /** Native pixel width of the file. Logos are never rendered wider than this. */
  width: number;
  height: number;
};

export const site = {
  /** Full brand name, used in titles, alt text, legal lines. */
  name: "Eighty20 Works",
  /** Short form used in casual copy ("Why Eighty20"). */
  shortName: "Eighty20",
  /**
   * Wordmark split for the text fallback logo (used only if logo files are missing):
   * `lead` renders in ink/white, `accent` in purple, `trail` in ink/white.
   */
  wordmark: { lead: "Eighty", accent: "20", trail: " Works" },
  tagline: "More clients. Less admin. Same team.",
  description:
    "Workflow automation and AI for law firms, chiropractors, and dental practices. We find the few changes that matter most and build them.",

  domain: "eighty20works.com",
  url: "https://eighty20works.com",

  // TODO: confirm the real contact inbox before launch.
  contactEmail: "hello@eighty20works.com",

  calendlyUrl: "https://calendly.com/flynn-oshaughnessy/30min",

  colors: {
    ink: "#090E17",
    accent: "#6801FD",
    accentHover: "#5500D4",
    white: "#FFFFFF",
    mist: "#F5F5F7",
    line: "#E4E6EB",
    /** Secondary text on white / mist (≈ 8:1 on white). */
    muted: "#4A5160",
    /** Secondary text on ink (≈ 8:1 on ink). */
    mutedOnDark: "#A9B0BE",
  },

  /**
   * Logo files in /public/brand. Set `logos` to `null` to fall back to the
   * text wordmark (e.g. if the files are removed or renamed).
   */
  logos: {
    /** Navy + purple wordmark for light backgrounds. */
    dark: { src: "/brand/logo-dark.png", width: 946, height: 243 },
    /** White + purple wordmark for dark backgrounds. */
    light: { src: "/brand/logo-light.png", width: 947, height: 240 },
    /** Double-slash mark only. */
    mark: { src: "/brand/mark.png", width: 512, height: 512 },
  } as { dark: LogoAsset; light: LogoAsset; mark: LogoAsset } | null,
} as const;

export type Site = typeof site;
