import { computeSnapshot, normalizeAnswers } from "@/lib/snapshot";
import type { Attribution } from "@/lib/utm";
import { UTM_KEYS } from "@/lib/utm";
import type { Answers, CompleteAnswers, SnapshotResult } from "@/lib/types";
import { HONEYPOT_FIELD, isValidEmail } from "@/lib/validation";
import { fillAudience, questions, painOptionsFor, toolOptionsFor } from "@/content/questions";
import { site } from "@/config/site";

/** What the browser POSTs to /api/lead. */
export type LeadRequest = {
  firstName: string;
  email: string;
  practiceName?: string;
  consent: boolean;
  answers: Answers;
  result: SnapshotResult;
  attribution: Attribution;
  pageUrl: string;
  submittedAt: string;
  [HONEYPOT_FIELD]?: string;
};

export type ParsedLead =
  | { kind: "spam" }
  | { kind: "invalid"; error: string }
  | {
      kind: "ok";
      firstName: string;
      email: string;
      practiceName: string;
      consent: boolean;
      answers: CompleteAnswers;
      attribution: Attribution;
      pageUrl: string;
      submittedAt: string;
    };

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export function parseLead(body: unknown): ParsedLead {
  if (!body || typeof body !== "object") return { kind: "invalid", error: "Invalid request." };
  const b = body as Record<string, unknown>;

  if (str(b[HONEYPOT_FIELD], 500)) return { kind: "spam" };

  const firstName = str(b.firstName, 80);
  const email = str(b.email, 254).toLowerCase();
  if (!firstName) return { kind: "invalid", error: "Please enter your first name." };
  if (!isValidEmail(email)) return { kind: "invalid", error: "Please enter a valid email address." };
  if (b.consent !== true) return { kind: "invalid", error: "Please confirm we can email you." };

  const answers = normalizeAnswers(b.answers);
  if (!answers) return { kind: "invalid", error: "Snapshot answers are missing." };

  const rawAttr = (b.attribution && typeof b.attribution === "object" ? b.attribution : {}) as Record<
    string,
    unknown
  >;
  const attribution: Attribution = {};
  for (const key of [...UTM_KEYS, "landing_page", "referrer"] as const) {
    const v = str(rawAttr[key], 500);
    if (v) attribution[key] = v;
  }

  return {
    kind: "ok",
    firstName,
    email,
    practiceName: str(b.practiceName, 120),
    consent: true,
    answers,
    attribution,
    pageUrl: str(b.pageUrl, 500),
    submittedAt: str(b.submittedAt, 40),
  };
}

const labelsFor = (ids: string[], options: { id: string; label: string }[]) =>
  ids.map((id) => options.find((o) => o.id === id)?.label ?? id);

/**
 * The payload sent to GoHighLevel. Flat, human-readable fields make GHL field
 * mapping easy; the full `answers` and `result` objects are included too.
 * The result is recomputed here so it can't be tampered with client-side.
 */
export function buildLeadPayload(lead: Extract<ParsedLead, { kind: "ok" }>) {
  const result = computeSnapshot(lead.answers);
  const a = lead.answers;
  const practiceLabel = questions.practice.options.find((o) => o.id === a.practice)?.label;
  const priorityLabel = questions.priority.options.find((o) => o.id === a.priority)?.label;
  const capacityLabel = questions.capacity.options.find((o) => o.id === a.capacity)?.label;

  return {
    source: `${site.domain} snapshot`,
    first_name: lead.firstName,
    email: lead.email,
    practice_name: lead.practiceName,
    consent: lead.consent,

    practice_type: practiceLabel ?? a.practice,
    priority: priorityLabel ? fillAudience(priorityLabel, a.practice) : a.priority,
    capacity: capacityLabel ?? "",
    pain_points: labelsFor(a.painPoints, painOptionsFor(a.practice)).join(", "),
    tools: labelsFor(a.tools, toolOptionsFor(a.practice)).join(", "),
    other_tool: a.otherTool,
    notes: a.notes,

    snapshot_headline: result.headline,
    opportunity_1: result.opportunities[0]?.title ?? "",
    opportunity_2: result.opportunities[1]?.title ?? "",
    opportunity_3: result.opportunities[2]?.title ?? "",

    utm_source: lead.attribution.utm_source ?? "",
    utm_medium: lead.attribution.utm_medium ?? "",
    utm_campaign: lead.attribution.utm_campaign ?? "",
    utm_term: lead.attribution.utm_term ?? "",
    utm_content: lead.attribution.utm_content ?? "",
    gclid: lead.attribution.gclid ?? "",
    fbclid: lead.attribution.fbclid ?? "",
    landing_page: lead.attribution.landing_page ?? "",
    referrer: lead.attribution.referrer ?? "",

    page_url: lead.pageUrl,
    submitted_at: lead.submittedAt,
    received_at: new Date().toISOString(),

    answers: a,
    result,
  };
}
