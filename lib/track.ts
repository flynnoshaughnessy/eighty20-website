/**
 * Analytics stub. Every tracked interaction goes through `track()`, so wiring up
 * Plausible or GA4 later is a one-file change.
 *
 * Plausible:  window.plausible?.(event, { props });
 * GA4:        window.gtag?.("event", event, props);
 */

export type TrackEvent =
  | "hero_cta_click" // props: { cta: "primary" | "secondary" }
  | "snapshot_step_view" // props: { step, number, practice? }
  | "snapshot_step_answer" // props: { step, value }
  | "snapshot_complete" // props: { practice, priority, capacity?, ... }
  | "lead_submit" // props: { status: "success" | "fail", reason? }
  | "calendly_click"; // props: { location: "hero" | "nav" | "results" | "footer" | "closing" }

export type TrackProps = Record<string, string | number | boolean | undefined>;

export function track(event: TrackEvent, props: TrackProps = {}): void {
  if (typeof window === "undefined") return;
  // TODO: replace with Plausible / GA4 once chosen.
  console.log("[track]", event, props);
}
