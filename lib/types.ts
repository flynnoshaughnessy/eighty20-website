export type Practice = "law" | "chiro" | "dental";
export type Priority = "growth" | "ops" | "both";
export type Capacity = "plenty" | "some" | "near";
export type ImpactTag = "Quick win" | "High impact";

/** What kind of system a tool is — used for "integrate, don't replace" notes. */
export type ToolCategory =
  | "pms" // practice management / EHR / PMS
  | "crm" // CRM / intake / marketing automation
  | "comms" // patient communication platforms
  | "email" // email marketing
  | "gbp" // Google Business Profile
  | "website"
  | "other"
  | "unsure";

export type StepId =
  | "practice"
  | "priority"
  | "capacity"
  | "painPoints"
  | "tools"
  | "notes";

/** Questionnaire answers as they accumulate (everything optional until answered). */
export type Answers = {
  practice?: Practice;
  priority?: Priority;
  capacity?: Capacity;
  painPoints: string[];
  tools: string[];
  otherTool: string;
  notes: string;
};

/** Answers once the required questions are filled in. */
export type CompleteAnswers = Answers & { practice: Practice; priority: Priority };

export type SnapshotOpportunity = {
  id: string;
  title: string;
  why: string;
  impact: ImpactTag;
  /** Optional "we integrate with your X" line when a known tool applies. */
  toolNote?: string;
};

export type SnapshotResult = {
  headline: string;
  opportunities: SnapshotOpportunity[];
  /**
   * Reserved for a future LLM-written narrative. The UI renders it when present,
   * so adding it later needs no UI changes.
   */
  narrative?: string;
  meta: {
    practice: Practice;
    priority: Priority;
    capacity?: Capacity;
    capacityFirst: boolean;
    foundations: boolean;
    knownTools: string[];
    version: string;
  };
};
