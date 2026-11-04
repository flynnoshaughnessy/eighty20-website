/**
 * Snapshot engine — pure and deterministic: answers in, result out.
 * No I/O, no randomness, no dates. Safe to run on the client and the server
 * (the API route recomputes it so the CRM always gets a trustworthy result).
 *
 * Future LLM narrative: write an async enhancer that takes (answers, result) and
 * returns { ...result, narrative }. The results UI already renders `narrative`
 * when present, so nothing in the UI has to change.
 */
import {
  CAPACITY_FIRST_ID,
  FOUNDATIONS_ID,
  catalog,
  fallbacks,
  growthMap,
  headlineOverrides,
  headlines,
  painMap,
  toolNoteTemplate,
} from "@/content/opportunities";
import {
  fillAudience,
  painOptionsFor,
  questions,
  toolOptionsFor,
} from "@/content/questions";
import type {
  Answers,
  Capacity,
  CompleteAnswers,
  Practice,
  Priority,
  SnapshotOpportunity,
  SnapshotResult,
  StepId,
} from "@/lib/types";

export const SNAPSHOT_VERSION = "1.0.0";
const RESULT_COUNT = 3;

const PRACTICES: Practice[] = ["law", "chiro", "dental"];
const PRIORITIES: Priority[] = ["growth", "ops", "both"];
const CAPACITIES: Capacity[] = ["plenty", "some", "near"];

export const emptyAnswers = (practice?: Practice): Answers => ({
  practice,
  painPoints: [],
  tools: [],
  otherTool: "",
  notes: "",
});

export function isPractice(v: unknown): v is Practice {
  return typeof v === "string" && (PRACTICES as string[]).includes(v);
}

/* ------------------------------------------------------------------ */
/* Branching                                                           */
/* ------------------------------------------------------------------ */

/**
 * The ordered list of screens for the current answers.
 * growth → capacity; ops → painPoints; both → capacity then painPoints.
 * Before priority is known we assume the 5-screen path.
 */
export function getStepPath(answers: Pick<Answers, "priority">): StepId[] {
  const path: StepId[] = ["practice", "priority"];
  const p = answers.priority;
  if (!p || p === "growth" || p === "both") path.push("capacity");
  if (p === "ops" || p === "both") path.push("painPoints");
  path.push("tools", "notes");
  return path;
}

/** Display number for a step ("3b" for the second Q3 on the "both" path). */
export function questionNumber(step: StepId, priority?: Priority): string {
  switch (step) {
    case "practice":
      return "1";
    case "priority":
      return "2";
    case "capacity":
      return "3";
    case "painPoints":
      return priority === "both" ? "3b" : "3";
    case "tools":
      return "4";
    case "notes":
      return "5";
  }
}

/** Remove answers that no longer apply after an earlier answer changes. */
export function pruneAnswers(a: Answers): Answers {
  const next = { ...a };
  if (next.priority === "ops") next.capacity = undefined;
  if (next.priority === "growth") next.painPoints = [];
  if (next.practice) {
    const validPain = new Set(painOptionsFor(next.practice).map((o) => o.id));
    const validTools = new Set(toolOptionsFor(next.practice).map((o) => o.id));
    next.painPoints = next.painPoints.filter((id) => validPain.has(id));
    next.tools = next.tools.filter((id) => validTools.has(id));
  }
  if (!next.tools.includes("other")) next.otherTool = "";
  return next;
}

/* ------------------------------------------------------------------ */
/* Validation (used by the API route on untrusted input)               */
/* ------------------------------------------------------------------ */

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const strArray = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

/** Coerce untrusted input into valid, complete answers — or null. */
export function normalizeAnswers(input: unknown): CompleteAnswers | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  if (!isPractice(raw.practice)) return null;
  if (typeof raw.priority !== "string" || !(PRIORITIES as string[]).includes(raw.priority))
    return null;
  const practice = raw.practice;
  const priority = raw.priority as Priority;

  const capacity =
    priority !== "ops" &&
    typeof raw.capacity === "string" &&
    (CAPACITIES as string[]).includes(raw.capacity)
      ? (raw.capacity as Capacity)
      : undefined;

  const validPain = new Set(painOptionsFor(practice).map((o) => o.id));
  const painPoints =
    priority === "growth"
      ? []
      : [...new Set(strArray(raw.painPoints))]
          .filter((id) => validPain.has(id))
          .slice(0, questions.painPoints.max);

  const validTools = new Set(toolOptionsFor(practice).map((o) => o.id));
  const tools = [...new Set(strArray(raw.tools))].filter((id) => validTools.has(id));

  return {
    practice,
    priority,
    capacity,
    painPoints,
    tools,
    otherTool: tools.includes("other") ? str(raw.otherTool, 100) : "",
    notes: str(raw.notes, questions.notes.maxLength),
  };
}

/* ------------------------------------------------------------------ */
/* Result                                                              */
/* ------------------------------------------------------------------ */

function headlineFor(a: CompleteAnswers): string {
  const cap: Capacity = a.capacity ?? "some";
  const override = headlineOverrides[a.practice]?.[a.priority];
  let template: string;
  if (typeof override === "string") template = override;
  else if (override && override[cap]) template = override[cap]!;
  else if (a.priority === "ops") template = headlines.ops;
  else template = headlines[a.priority][cap];

  const firstPain = painOptionsFor(a.practice).find((o) => o.id === a.painPoints[0]);
  const pain = firstPain ? firstPain.label.toLowerCase() : headlines.painFallback;
  return fillAudience(template.replaceAll("{pain}", pain), a.practice);
}

/** Interleave two lists: a0, b0, a1, b1, … */
function interleave<T>(a: T[], b: T[]): T[] {
  const out: T[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (i < a.length) out.push(a[i]);
    if (i < b.length) out.push(b[i]);
  }
  return out;
}

export function computeSnapshot(a: CompleteAnswers): SnapshotResult {
  const { practice, priority } = a;
  const capacity = priority === "ops" ? undefined : a.capacity;
  const wantsGrowth = priority === "growth" || priority === "both";

  // Rule: growth + close to capacity → freeing capacity must come first.
  const capacityFirst = wantsGrowth && capacity === "near";

  // Tools
  const toolOptions = toolOptionsFor(practice);
  const knownTools = toolOptions.filter(
    (t) => a.tools.includes(t.id) && t.category !== "other" && t.category !== "unsure",
  );
  const foundations = a.tools.length === 0 || a.tools.includes("not-sure");

  // Candidate ids by priority
  const painIds = a.painPoints.map((p) => painMap[practice][p]).filter(Boolean);
  const growthIds = wantsGrowth ? growthMap[practice][capacity ?? "some"] : [];

  let primary: string[];
  if (priority === "growth") primary = growthIds;
  else if (priority === "ops") primary = painIds;
  else primary = interleave(painIds, growthIds);

  const ordered = [
    ...(capacityFirst ? [CAPACITY_FIRST_ID] : []),
    ...primary,
    ...fallbacks[practice][priority],
  ].filter((id) => id !== FOUNDATIONS_ID);

  const unique = [...new Set(ordered)].filter((id) => catalog[practice][id]);

  // Reserve the last slot for foundations when they have no tools / aren't sure.
  const picked = foundations
    ? [...unique.slice(0, RESULT_COUNT - 1), FOUNDATIONS_ID]
    : unique.slice(0, RESULT_COUNT);

  // Tool notes: mention each known tool once, on the first opportunity it fits.
  const usedTools = new Set<string>();
  const opportunities: SnapshotOpportunity[] = picked.map((id) => {
    const c = catalog[practice][id];
    const tool = knownTools.find(
      (t) => !usedTools.has(t.id) && c.integrates?.includes(t.category),
    );
    if (tool) usedTools.add(tool.id);
    return {
      id,
      title: fillAudience(c.title, practice),
      why: fillAudience(c.why, practice),
      impact: c.impact,
      ...(tool ? { toolNote: toolNoteTemplate.replaceAll("{tool}", tool.label) } : {}),
    };
  });

  return {
    headline: headlineFor(a),
    opportunities,
    meta: {
      practice,
      priority,
      capacity,
      capacityFirst,
      foundations,
      knownTools: knownTools.map((t) => t.id),
      version: SNAPSHOT_VERSION,
    },
  };
}
