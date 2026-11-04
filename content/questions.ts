import type { Capacity, Practice, Priority, ToolCategory } from "@/lib/types";

/**
 * Questionnaire copy and options.
 * `{audience}` is replaced with "clients" (law) or "patients" (chiro/dental).
 * Option `id`s are stored in answers and sent to the CRM — change labels freely,
 * but avoid changing ids once live (opportunities.ts references them).
 */

export const audience: Record<Practice, { plural: string; singular: string }> = {
  law: { plural: "clients", singular: "client" },
  chiro: { plural: "patients", singular: "patient" },
  dental: { plural: "patients", singular: "patient" },
};

export type Option<T extends string = string> = { id: T; label: string };
export type ToolOption = Option & { category: ToolCategory };

export const questions = {
  practice: {
    title: "What type of practice are you?",
    options: [
      { id: "law", label: "Law firm" },
      { id: "chiro", label: "Chiropractic" },
      { id: "dental", label: "Dental" },
    ] satisfies Option<Practice>[],
  },

  priority: {
    title: "What's your #1 priority right now?",
    options: [
      { id: "growth", label: "Bring in more new {audience}" },
      { id: "ops", label: "Fix operations and save time" },
      { id: "both", label: "Both" },
    ] satisfies Option<Priority>[],
  },

  capacity: {
    title: "How much room do you have for new {audience}?",
    options: [
      { id: "plenty", label: "Plenty of room" },
      { id: "some", label: "Some room" },
      { id: "near", label: "We're close to capacity" },
    ] satisfies Option<Capacity>[],
  },

  painPoints: {
    title: "Where does your team lose the most time?",
    helper: "Pick up to 3.",
    max: 3,
    options: {
      law: [
        { id: "intake", label: "Intake & lead follow-up" },
        { id: "docs", label: "Document prep" },
        { id: "updates", label: "Client updates & communication" },
        { id: "billing", label: "Billing & collections" },
        { id: "scheduling", label: "Scheduling" },
      ],
      chiro: [
        { id: "noshows", label: "Scheduling & no-shows" },
        { id: "insurance", label: "Insurance verification" },
        { id: "paperwork", label: "Intake paperwork" },
        { id: "reactivation", label: "Patient reactivation" },
        { id: "reviews", label: "Reviews & reputation" },
      ],
      dental: [
        { id: "recall", label: "Recall & hygiene reactivation" },
        { id: "insurance", label: "Insurance verification" },
        { id: "intake", label: "New-patient intake" },
        { id: "noshows", label: "Scheduling & no-shows" },
        { id: "reviews", label: "Reviews & reputation" },
      ],
    } satisfies Record<Practice, Option[]>,
  },

  tools: {
    title: "Which tools do you use today?",
    helper: "Select all that apply.",
    otherLabel: "Which other tools?",
    otherPlaceholder: "e.g. Calendly, QuickBooks",
    options: {
      law: [
        { id: "clio", label: "Clio", category: "pms" },
        { id: "mycase", label: "MyCase", category: "pms" },
        { id: "filevine", label: "Filevine", category: "pms" },
        { id: "lawmatics", label: "Lawmatics", category: "crm" },
        { id: "practicepanther", label: "PracticePanther", category: "pms" },
        { id: "smokeball", label: "Smokeball", category: "pms" },
      ],
      chiro: [
        { id: "chirotouch", label: "ChiroTouch", category: "pms" },
        { id: "jane", label: "Jane", category: "pms" },
        { id: "chirofusion", label: "ChiroFusion", category: "pms" },
        { id: "genesis", label: "Genesis", category: "pms" },
      ],
      dental: [
        { id: "dentrix", label: "Dentrix", category: "pms" },
        { id: "eaglesoft", label: "Eaglesoft", category: "pms" },
        { id: "opendental", label: "Open Dental", category: "pms" },
        { id: "curve", label: "Curve", category: "pms" },
        { id: "weave", label: "Weave", category: "comms" },
        { id: "nexhealth", label: "NexHealth", category: "comms" },
      ],
      shared: [
        { id: "gbp", label: "Google Business Profile", category: "gbp" },
        { id: "hubspot", label: "HubSpot", category: "crm" },
        { id: "gohighlevel", label: "GoHighLevel", category: "crm" },
        { id: "mailchimp", label: "Mailchimp / Constant Contact", category: "email" },
        { id: "website", label: "WordPress / Wix / Squarespace site", category: "website" },
        { id: "other", label: "Other", category: "other" },
        { id: "not-sure", label: "Not sure", category: "unsure" },
      ],
    } satisfies Record<Practice | "shared", ToolOption[]>,
  },

  notes: {
    title: "Anything else we should know?",
    helper: "Optional.",
    label: "Anything else we should know",
    placeholder: "Goals, frustrations, what you've tried…",
    maxLength: 2000,
  },

  ui: {
    back: "Back",
    continue: "Continue",
    seeResults: "See my results",
    skip: "Skip",
    exit: "Exit",
    /** {n} = question number (e.g. "3b"), {total} = 5. */
    progress: "Question {n} of {total}",
    totalQuestions: 5,
    maxReached: "You've picked 3 — deselect one to change.",
  },
} as const;

/** Options for a practice's tool question (practice-specific first, then shared). */
export function toolOptionsFor(practice: Practice): ToolOption[] {
  return [...questions.tools.options[practice], ...questions.tools.options.shared];
}

export function painOptionsFor(practice: Practice): Option[] {
  return questions.painPoints.options[practice];
}

/** Replace {audience} / {Audience} placeholders. */
export function fillAudience(text: string, practice: Practice | undefined): string {
  const a = practice ? audience[practice] : { plural: "clients", singular: "client" };
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return text
    .replaceAll("{audience}", a.plural)
    .replaceAll("{Audience}", cap(a.plural))
    .replaceAll("{audienceSingular}", a.singular);
}
