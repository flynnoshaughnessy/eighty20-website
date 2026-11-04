"use client";

import { useEffect, useRef, useState } from "react";
import type { Answers, SnapshotResult } from "@/lib/types";
import { CalendlyButton } from "@/components/CalendlyButton";
import { LeadCaptureForm } from "@/components/snapshot/LeadCaptureForm";
import { results as copy } from "@/content/results";

export function Results({
  answers,
  result,
  onEdit,
  onRestart,
}: {
  answers: Answers;
  result: SnapshotResult;
  onEdit: () => void;
  onRestart: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [contact, setContact] = useState<{ name?: string; email?: string }>({});

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="step-forward mx-auto w-full max-w-5xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-accent">{copy.eyebrow}</p>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="max-w-4xl font-display text-[clamp(2rem,5.2vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance focus:outline-none"
      >
        {result.headline}
      </h1>
      {result.narrative && (
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{result.narrative}</p>
      )}

      <h2 className="mt-14 text-xl font-bold">{copy.opportunitiesHeading}</h2>
      <ol className="mt-5 grid gap-4 lg:grid-cols-3">
        {result.opportunities.map((o, i) => (
          <li key={o.id} className="flex flex-col rounded-xl border-2 border-line bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-sm font-bold tracking-[0.14em] text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] ${
                  o.impact === "High impact" ? "bg-accent text-white" : "bg-ink text-white"
                }`}
              >
                {o.impact}
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-[-0.025em]">
              {o.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{o.why}</p>
            {o.toolNote && (
              <p className="mt-4 flex gap-2 border-t border-line pt-4 text-[15px] font-medium text-ink">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 size-3.5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8.5l3.2 3L13 4.5" />
                </svg>
                {o.toolNote}
              </p>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <LeadCaptureForm answers={answers} result={result} onContactChange={setContact} />

        <aside className="on-dark flex flex-col justify-between rounded-xl bg-ink p-7 text-white sm:p-9">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.03em]">
              {copy.callHeading}
            </h2>
            <p className="mt-4 leading-relaxed text-muted-dark">{copy.callBody}</p>
          </div>
          <CalendlyButton
            location="results"
            variant="primary"
            size="lg"
            className="mt-8 w-full"
            prefill={contact}
          >
            {copy.callCta}
          </CalendlyButton>
        </aside>
      </div>

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
        <button type="button" onClick={onEdit} className="rounded-sm text-muted underline-offset-4 hover:text-ink hover:underline">
          {copy.editAnswers}
        </button>
        <button type="button" onClick={onRestart} className="rounded-sm text-muted underline-offset-4 hover:text-ink hover:underline">
          {copy.startOver}
        </button>
      </div>
    </div>
  );
}
