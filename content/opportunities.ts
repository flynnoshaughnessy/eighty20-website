import type { Capacity, ImpactTag, Practice, Priority, ToolCategory } from "@/lib/types";

/**
 * Snapshot opportunity library — FIRST DRAFT, edit freely.
 *
 * How it fits together (see lib/snapshot.ts for the rules):
 *   catalog[practice][id]          → the actual copy for each opportunity
 *   painMap[practice][painPointId] → which opportunity answers a time-loss pain point
 *   growthMap[practice][capacity]  → growth opportunities, by how much room they have
 *   fallbacks[practice][priority]  → used to fill any remaining slots, in order
 *
 * Placeholders: {audience} → clients / patients, {audienceSingular} → client / patient.
 * Each `why` should stay ONE sentence.
 * `integrates` lists tool categories this opportunity plugs into; when the visitor
 * uses a tool in one of those categories we add an "integrate, don't replace" note.
 */

export type OpportunityContent = {
  title: string;
  why: string;
  impact: ImpactTag;
  integrates?: ToolCategory[];
};

/** Every practice catalog must define these two ids — the rules depend on them. */
export const CAPACITY_FIRST_ID = "free-capacity";
export const FOUNDATIONS_ID = "foundations";

type Catalog = Record<string, OpportunityContent>;

export const catalog: Record<Practice, Catalog> = {
  law: {
    "free-capacity": {
      title: "Free up capacity before adding demand",
      why: "More leads won't help if you can't absorb them, so automating intake, document prep, and client updates is the fastest way to make room for new clients.",
      impact: "High impact",
      integrates: ["pms", "crm"],
    },
    foundations: {
      title: "Put your marketing foundations in place",
      why: "A simple CRM, a complete Google Business Profile, and basic lead tracking let you see where clients come from before you spend another dollar.",
      impact: "Quick win",
    },
    "speed-to-lead": {
      title: "Respond to every new inquiry in under 5 minutes",
      why: "Prospective clients usually hire the first firm that gets back to them, so instant text and email follow-up wins matters you're already paying to attract.",
      impact: "Quick win",
      integrates: ["crm", "pms"],
    },
    "intake-automation": {
      title: "Turn intake into a guided, automated workflow",
      why: "Online intake forms, conflict-check prompts, and e-signature routing remove hours of back-and-forth from every new matter.",
      impact: "High impact",
      integrates: ["pms", "crm"],
    },
    "doc-automation": {
      title: "Automate your most-used documents",
      why: "Engagement letters, demand letters, and standard filings assembled straight from intake data give attorneys and paralegals hours back every week.",
      impact: "High impact",
      integrates: ["pms"],
    },
    "client-updates": {
      title: "Send case status updates automatically",
      why: "Updates triggered by case milestones cut the \"any news?\" calls and lift client satisfaction and reviews at the same time.",
      impact: "Quick win",
      integrates: ["pms", "crm"],
    },
    billing: {
      title: "Put collections on autopilot",
      why: "Automated invoice reminders with one-click payment links shorten time-to-cash without awkward phone calls.",
      impact: "Quick win",
      integrates: ["pms"],
    },
    scheduling: {
      title: "Let clients self-book consultations",
      why: "Online booking with automated reminders ends phone tag and cuts consultation no-shows.",
      impact: "Quick win",
      integrates: ["pms", "crm"],
    },
    reviews: {
      title: "Ask for a review at every case close",
      why: "Reviews are the strongest trust signal in local search, and one automated ask at the right moment compounds every month.",
      impact: "Quick win",
      integrates: ["gbp", "crm"],
    },
    "local-seo": {
      title: "Win the map results for your practice areas",
      why: "A fully built-out Google Business Profile and focused practice-area pages capture high-intent searches your competitors are missing.",
      impact: "High impact",
      integrates: ["gbp", "website"],
    },
    referrals: {
      title: "Turn past clients and partners into a referral engine",
      why: "A light-touch nurture to past clients and referral partners produces your lowest-cost, highest-trust new matters.",
      impact: "High impact",
      integrates: ["crm", "email"],
    },
    "case-quality": {
      title: "Raise case quality, not case count",
      why: "Tighter qualification at intake makes sure your limited capacity goes to the matters with the best fit and fee.",
      impact: "High impact",
      integrates: ["crm", "pms"],
    },
    "after-hours-ai": {
      title: "Add an AI assistant for after-hours inquiries",
      why: "Many inquiries arrive after hours, and an AI assistant can capture the details and book a consultation while your office is closed.",
      impact: "High impact",
      integrates: ["crm", "pms"],
    },
  },

  chiro: {
    "free-capacity": {
      title: "Free up capacity before adding demand",
      why: "More leads won't help if you can't absorb them, so automating scheduling, intake, and insurance checks is the fastest way to open room for new patients.",
      impact: "High impact",
      integrates: ["pms"],
    },
    foundations: {
      title: "Put your marketing foundations in place",
      why: "A simple CRM, a complete Google Business Profile, and basic tracking show you where patients come from before you spend more on ads.",
      impact: "Quick win",
    },
    noshows: {
      title: "Cut no-shows with two-way reminders",
      why: "Text reminders with one-tap rescheduling recover visits that would otherwise be empty slots on the schedule.",
      impact: "Quick win",
      integrates: ["pms", "comms"],
    },
    insurance: {
      title: "Automate insurance verification before the visit",
      why: "Checking benefits ahead of time saves front-desk hours and prevents the surprise bills that drive patients away.",
      impact: "High impact",
      integrates: ["pms"],
    },
    "digital-intake": {
      title: "Move intake paperwork online",
      why: "Patients finish forms on their phone before they arrive, so visits start on time and nothing gets typed in twice.",
      impact: "Quick win",
      integrates: ["pms"],
    },
    reactivation: {
      title: "Reactivate inactive patients automatically",
      why: "Your past-patient list is your cheapest source of visits, and a timed text and email sequence brings people back to care.",
      impact: "High impact",
      integrates: ["pms", "email", "crm"],
    },
    reviews: {
      title: "Ask every happy patient for a review",
      why: "Automated requests after visits build the star rating and review volume that win local search.",
      impact: "Quick win",
      integrates: ["gbp", "pms"],
    },
    "care-plan": {
      title: "Keep patients on their care plan",
      why: "Automated check-ins and visit reminders lift care-plan completion, which improves outcomes and revenue per patient together.",
      impact: "High impact",
      integrates: ["pms", "comms"],
    },
    "local-seo": {
      title: "Own the local map results for chiropractic",
      why: "A fully optimized Google Business Profile and condition-specific pages put you in front of people searching for relief right now.",
      impact: "High impact",
      integrates: ["gbp", "website"],
    },
    "speed-to-lead": {
      title: "Answer new-patient inquiries in minutes",
      why: "Fast automated replies to web and phone leads book patients before they call the next clinic on the list.",
      impact: "Quick win",
      integrates: ["crm", "pms"],
    },
    "online-booking": {
      title: "Let new patients book online, 24/7",
      why: "Self-scheduling captures the people who search at night and won't call during office hours.",
      impact: "Quick win",
      integrates: ["pms", "website"],
    },
    "after-hours-ai": {
      title: "Add an AI assistant for calls and texts",
      why: "An AI front-desk assistant answers common questions and books visits when your team is busy or the office is closed.",
      impact: "High impact",
      integrates: ["pms", "crm"],
    },
  },

  dental: {
    "free-capacity": {
      title: "Free up capacity before adding demand",
      why: "More leads won't help if you can't absorb them, so automating confirmations, intake, and insurance checks is the fastest way to open chair time.",
      impact: "High impact",
      integrates: ["pms", "comms"],
    },
    foundations: {
      title: "Put your marketing foundations in place",
      why: "A simple CRM, a complete Google Business Profile, and basic call and form tracking show you which marketing actually fills chairs.",
      impact: "Quick win",
    },
    recall: {
      title: "Fill the hygiene schedule with automated recall",
      why: "Overdue hygiene patients are revenue waiting to happen, and an automated recall sequence puts them back on the schedule.",
      impact: "High impact",
      integrates: ["pms", "comms"],
    },
    insurance: {
      title: "Automate insurance eligibility checks",
      why: "Verifying coverage before appointments saves front-desk hours and avoids awkward billing conversations in the chair.",
      impact: "High impact",
      integrates: ["pms"],
    },
    "new-patient-intake": {
      title: "Digitize new-patient intake",
      why: "Mobile-friendly forms that flow straight into your system cut check-in time and data-entry errors.",
      impact: "Quick win",
      integrates: ["pms", "comms"],
    },
    noshows: {
      title: "Cut no-shows and fill last-minute openings",
      why: "Automated confirmations plus a quick-fill waitlist turn cancellations into booked chair time.",
      impact: "Quick win",
      integrates: ["pms", "comms"],
    },
    reviews: {
      title: "Turn happy patients into 5-star reviews",
      why: "A timely, automated review request after each visit steadily builds the reputation that wins new patients in local search.",
      impact: "Quick win",
      integrates: ["gbp", "comms", "pms"],
    },
    "treatment-acceptance": {
      title: "Follow up on unscheduled treatment",
      why: "Friendly automated follow-up on diagnosed but unscheduled treatment recovers production you've already earned.",
      impact: "High impact",
      integrates: ["pms", "comms"],
    },
    "local-seo": {
      title: "Win local search for high-value services",
      why: "Dedicated pages and a strong Google profile for implants, aligners, and cosmetic work attract the cases that matter most.",
      impact: "High impact",
      integrates: ["gbp", "website"],
    },
    "speed-to-lead": {
      title: "Respond to new-patient inquiries in minutes",
      why: "Instant text-back on missed calls and web forms books new patients before they move on to the next practice.",
      impact: "Quick win",
      integrates: ["comms", "crm"],
    },
    "online-booking": {
      title: "Let new patients book online, 24/7",
      why: "Real-time online scheduling captures patients who research at night and would never call during office hours.",
      impact: "Quick win",
      integrates: ["pms", "comms", "website"],
    },
    "after-hours-ai": {
      title: "Add an AI assistant for calls and texts",
      why: "An AI front-desk assistant handles routine questions and booking requests so your team can focus on patients in the office.",
      impact: "High impact",
      integrates: ["pms", "comms"],
    },
  },
};

/** Time-loss pain point (from questions.ts) → opportunity id. Used for "ops" and "both". */
export const painMap: Record<Practice, Record<string, string>> = {
  law: {
    intake: "intake-automation",
    docs: "doc-automation",
    updates: "client-updates",
    billing: "billing",
    scheduling: "scheduling",
  },
  chiro: {
    noshows: "noshows",
    insurance: "insurance",
    paperwork: "digital-intake",
    reactivation: "reactivation",
    reviews: "reviews",
  },
  dental: {
    recall: "recall",
    insurance: "insurance",
    intake: "new-patient-intake",
    noshows: "noshows",
    reviews: "reviews",
  },
};

/** Growth opportunities by capacity. Used for "growth" and "both". */
export const growthMap: Record<Practice, Record<Capacity, string[]>> = {
  law: {
    plenty: ["speed-to-lead", "local-seo"],
    some: ["speed-to-lead", "referrals"],
    near: ["case-quality", "reviews"],
  },
  chiro: {
    plenty: ["local-seo", "online-booking"],
    some: ["reactivation", "reviews"],
    near: ["care-plan", "reviews"],
  },
  dental: {
    plenty: ["local-seo", "speed-to-lead"],
    some: ["recall", "reviews"],
    near: ["treatment-acceptance", "reviews"],
  },
};

/** Fill-ins, in order, when the rules above produce fewer than 3. */
export const fallbacks: Record<Practice, Record<Priority, string[]>> = {
  law: {
    growth: ["reviews", "after-hours-ai", "referrals"],
    ops: ["intake-automation", "client-updates", "after-hours-ai"],
    both: ["speed-to-lead", "intake-automation", "reviews"],
  },
  chiro: {
    growth: ["speed-to-lead", "reviews", "reactivation"],
    ops: ["noshows", "digital-intake", "after-hours-ai"],
    both: ["noshows", "reactivation", "reviews"],
  },
  dental: {
    growth: ["reviews", "recall", "online-booking"],
    ops: ["noshows", "new-patient-intake", "after-hours-ai"],
    both: ["recall", "noshows", "reviews"],
  },
};

/**
 * One-line headline diagnosis.
 * {pain} = the first time-loss area they picked (lowercased label).
 * Keyed by priority, then capacity where relevant. Add per-practice overrides
 * in `headlineOverrides` if a practice needs different wording.
 */
export const headlines = {
  growth: {
    plenty: "You have room for more {audience}. The biggest levers are getting found and responding first.",
    some: "You can take on more {audience}. Convert the demand you already have before buying more.",
    near: "Your ceiling is capacity, not leads. Free up your team before you add demand.",
  },
  ops: "Your team is losing hours to {pain}. Automating that is your 80/20 move.",
  both: {
    plenty: "Fix {pain} first, then turn up new-{audienceSingular} demand. That order compounds.",
    some: "Fix {pain} first, then turn up new-{audienceSingular} demand. That order compounds.",
    near: "Your ceiling is capacity, not leads. Free up time in {pain}, then grow.",
  },
  /** Used when a {pain} isn't available. */
  painFallback: "admin work",
} as const;

export const headlineOverrides: Partial<
  Record<Practice, Partial<Record<Priority, string | Partial<Record<Capacity, string>>>>>
> = {
  // Example: dental: { growth: { plenty: "Your chairs have room. ..." } },
};

/** {tool} = the tool's display name. */
export const toolNoteTemplate = "Works with your {tool}. We integrate with it rather than replace it.";
