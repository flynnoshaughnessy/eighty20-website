/**
 * UTM capture. Runs on every page load (see components/UtmCapture.tsx) and keeps
 * the attribution in sessionStorage so it survives the hop from / to /snapshot.
 * Questionnaire answers are never stored — only these attribution fields.
 */

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type Attribution = Partial<Record<UtmKey, string>> & {
  landing_page?: string;
  referrer?: string;
};

const STORAGE_KEY = "e20_attribution";

function read(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}

function write(value: Attribution) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode, blocked) — attribution is best-effort */
  }
}

/** Store UTM params from the current URL. Latest campaign wins; landing page/referrer are first-touch. */
export function captureUtm(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const existing = read();
  const next: Attribution = { ...existing };

  const incoming: Partial<Record<UtmKey, string>> = {};
  for (const key of UTM_KEYS) {
    const v = params.get(key);
    if (v) incoming[key] = v.slice(0, 200);
  }
  if (Object.keys(incoming).length > 0) {
    for (const key of UTM_KEYS) delete next[key];
    Object.assign(next, incoming);
  }

  if (!next.landing_page) next.landing_page = window.location.pathname + window.location.search;
  if (next.referrer === undefined) next.referrer = document.referrer || "";

  write(next);
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  return read();
}
