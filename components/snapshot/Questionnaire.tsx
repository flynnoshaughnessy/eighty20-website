"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  fillAudience,
  painOptionsFor,
  questions,
  toolOptionsFor,
} from "@/content/questions";
import {
  computeSnapshot,
  emptyAnswers,
  getStepPath,
  isPractice,
  pruneAnswers,
  questionNumber,
} from "@/lib/snapshot";
import { track } from "@/lib/track";
import type {
  Answers,
  Capacity,
  CompleteAnswers,
  Practice,
  Priority,
  SnapshotResult,
  StepId,
} from "@/lib/types";
import { ChoiceCard, CheckCard } from "@/components/snapshot/OptionCard";
import { ProgressBar } from "@/components/snapshot/ProgressBar";
import { Results } from "@/components/snapshot/Results";
import { buttonClasses } from "@/components/ButtonLink";

const AUTO_ADVANCE_MS = 260;

/** Reads ?practice= and (re)starts the flow when it changes. */
export function Questionnaire() {
  const params = useSearchParams();
  const pre = params.get("practice");
  const initialPractice = isPractice(pre) ? pre : undefined;
  return <Flow key={initialPractice ?? "none"} initialPractice={initialPractice} />;
}

function Flow({ initialPractice }: { initialPractice?: Practice }) {
  const [answers, setAnswers] = useState<Answers>(() => emptyAnswers(initialPractice));
  // With ?practice= we start at Q2 (Q1 stays reachable via Back, preselected).
  const [stepIndex, setStepIndex] = useState(initialPractice ? 1 : 0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [result, setResult] = useState<SnapshotResult | null>(null);

  const advanceTimer = useRef<number | undefined>(undefined);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMounted = useRef(false);

  const path = getStepPath(answers);
  const step: StepId = path[Math.min(stepIndex, path.length - 1)];
  const practice = answers.practice;
  const number = questionNumber(step, answers.priority);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  // Track each step view and move focus to the new question for keyboard/screen-reader users.
  useEffect(() => {
    if (result) return;
    track("snapshot_step_view", { step, number, practice });
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
    // Only re-run when the visible step changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, result]);

  function goNext(from: StepId, next: Answers) {
    const p = getStepPath(next);
    const i = p.indexOf(from) + 1;
    if (i >= p.length) return finish(next);
    setDirection("forward");
    setStepIndex(i);
  }

  function goBack() {
    window.clearTimeout(advanceTimer.current);
    if (stepIndex === 0) return;
    setDirection("back");
    setStepIndex(stepIndex - 1);
  }

  function finish(final: Answers) {
    const complete = final as CompleteAnswers;
    const r = computeSnapshot(complete);
    setResult(r);
    track("snapshot_complete", {
      practice: complete.practice,
      priority: complete.priority,
      capacity: complete.capacity,
      pain_points: complete.painPoints.join(","),
      tools: complete.tools.join(","),
      has_notes: complete.notes.length > 0,
      capacity_first: r.meta.capacityFirst,
    });
    window.scrollTo({ top: 0 });
  }

  /** Single-choice: save, show the selection briefly, then advance. */
  function choose<K extends "practice" | "priority" | "capacity">(field: K, value: Answers[K]) {
    const next = pruneAnswers({ ...answers, [field]: value });
    setAnswers(next);
    track("snapshot_step_answer", { step, value: String(value) });
    window.clearTimeout(advanceTimer.current);
    const from = step;
    advanceTimer.current = window.setTimeout(() => goNext(from, next), AUTO_ADVANCE_MS);
  }

  function togglePain(id: string) {
    const cur = answers.painPoints;
    if (cur.includes(id)) {
      setAnswers({ ...answers, painPoints: cur.filter((x) => x !== id) });
    } else if (cur.length < questions.painPoints.max) {
      setAnswers({ ...answers, painPoints: [...cur, id] });
    }
  }

  function toggleTool(id: string) {
    const cur = answers.tools;
    let tools: string[];
    if (cur.includes(id)) tools = cur.filter((x) => x !== id);
    else if (id === "not-sure") tools = ["not-sure"]; // "Not sure" is exclusive
    else tools = [...cur.filter((x) => x !== "not-sure"), id];
    setAnswers(pruneAnswers({ ...answers, tools }));
  }

  function continueMulti() {
    const value = step === "painPoints" ? answers.painPoints : answers.tools;
    track("snapshot_step_answer", {
      step,
      value: value.join(",") || "none",
      ...(step === "tools" && answers.otherTool ? { other: answers.otherTool } : {}),
    });
    goNext(step, answers);
  }

  function submitNotes(skip: boolean) {
    const next = skip ? { ...answers, notes: "" } : { ...answers, notes: answers.notes.trim() };
    setAnswers(next);
    track("snapshot_step_answer", { step: "notes", value: skip ? "skipped" : "provided" });
    finish(next);
  }

  /* ---------------- Results ---------------- */

  if (result) {
    return (
      <>
        <ProgressBar value={1} label="Complete" />
        <Results
          answers={answers}
          result={result}
          onEdit={() => {
            setResult(null);
            setDirection("back");
            setStepIndex(path.length - 1);
          }}
          onRestart={() => {
            setResult(null);
            setAnswers(emptyAnswers());
            setDirection("back");
            setStepIndex(0);
          }}
        />
      </>
    );
  }

  /* ---------------- Questions ---------------- */

  const progressLabel = questions.ui.progress
    .replace("{n}", number)
    .replace("{total}", String(questions.ui.totalQuestions));
  const title = (t: string) => fillAudience(t, practice);

  let heading = "";
  let helper: string | undefined;
  let body: React.ReactNode = null;

  switch (step) {
    case "practice":
      heading = questions.practice.title;
      body = (
        <div className="grid gap-3">
          {questions.practice.options.map((o) => (
            <ChoiceCard
              key={o.id}
              label={o.label}
              selected={answers.practice === o.id}
              onSelect={() => choose("practice", o.id as Practice)}
            />
          ))}
        </div>
      );
      break;

    case "priority":
      heading = questions.priority.title;
      body = (
        <div className="grid gap-3">
          {questions.priority.options.map((o) => (
            <ChoiceCard
              key={o.id}
              label={title(o.label)}
              selected={answers.priority === o.id}
              onSelect={() => choose("priority", o.id as Priority)}
            />
          ))}
        </div>
      );
      break;

    case "capacity":
      heading = title(questions.capacity.title);
      body = (
        <div className="grid gap-3">
          {questions.capacity.options.map((o) => (
            <ChoiceCard
              key={o.id}
              label={o.label}
              selected={answers.capacity === o.id}
              onSelect={() => choose("capacity", o.id as Capacity)}
            />
          ))}
        </div>
      );
      break;

    case "painPoints": {
      heading = questions.painPoints.title;
      helper = questions.painPoints.helper;
      const max = questions.painPoints.max;
      const atMax = answers.painPoints.length >= max;
      body = (
        <fieldset>
          <legend className="sr-only">{heading}</legend>
          <div className="grid gap-3">
            {painOptionsFor(practice!).map((o) => {
              const checked = answers.painPoints.includes(o.id);
              return (
                <CheckCard
                  key={o.id}
                  name="painPoints"
                  value={o.id}
                  label={o.label}
                  checked={checked}
                  disabled={!checked && atMax}
                  onToggle={() => togglePain(o.id)}
                />
              );
            })}
          </div>
          <p aria-live="polite" className="mt-4 min-h-6 text-[15px] text-muted">
            {atMax ? questions.ui.maxReached : `${answers.painPoints.length} of ${max} selected`}
          </p>
        </fieldset>
      );
      break;
    }

    case "tools": {
      heading = questions.tools.title;
      helper = questions.tools.helper;
      const showOther = answers.tools.includes("other");
      body = (
        <fieldset>
          <legend className="sr-only">{heading}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {toolOptionsFor(practice!).map((o) => (
              <CheckCard
                key={o.id}
                name="tools"
                value={o.id}
                label={o.label}
                checked={answers.tools.includes(o.id)}
                onToggle={() => toggleTool(o.id)}
              />
            ))}
          </div>
          {showOther && (
            <div className="mt-5">
              <label htmlFor="other-tool" className="mb-2 block font-semibold">
                {questions.tools.otherLabel}
              </label>
              <input
                id="other-tool"
                type="text"
                maxLength={100}
                autoFocus
                value={answers.otherTool}
                placeholder={questions.tools.otherPlaceholder}
                onChange={(e) => setAnswers({ ...answers, otherTool: e.target.value })}
                className="h-12 w-full rounded-md border-2 border-line px-4 text-[17px] placeholder:text-muted/70 focus:border-accent focus:outline-none focus-visible:outline-none"
              />
            </div>
          )}
        </fieldset>
      );
      break;
    }

    case "notes":
      heading = questions.notes.title;
      helper = questions.notes.helper;
      body = (
        <div>
          <label htmlFor="notes" className="sr-only">
            {questions.notes.label}
          </label>
          <textarea
            id="notes"
            rows={5}
            maxLength={questions.notes.maxLength}
            value={answers.notes}
            placeholder={questions.notes.placeholder}
            onChange={(e) => setAnswers({ ...answers, notes: e.target.value })}
            className="w-full resize-y rounded-xl border-2 border-line px-5 py-4 text-[17px] leading-relaxed placeholder:text-muted/70 focus:border-accent focus:outline-none focus-visible:outline-none"
          />
        </div>
      );
      break;
  }

  const isMulti = step === "painPoints" || step === "tools";
  const canContinue = step !== "painPoints" || answers.painPoints.length > 0;

  return (
    <>
      <ProgressBar value={stepIndex / path.length} label={progressLabel} />
      <div className="mx-auto w-full max-w-2xl px-4 pb-20 pt-10 sm:px-6 sm:pt-16">
        <div key={step} className={direction === "forward" ? "step-forward" : "step-back"}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-accent">
            {progressLabel}
          </p>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-[clamp(2rem,6vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance focus:outline-none"
          >
            {heading}
          </h1>
          {helper && <p className="mt-3 text-lg text-muted">{helper}</p>}
          <div className="mt-8 sm:mt-10">{body}</div>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4">
          {stepIndex > 0 ? (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex h-12 items-center gap-2 rounded-md px-2 font-semibold text-muted hover:text-ink"
            >
              <span aria-hidden="true">←</span> {questions.ui.back}
            </button>
          ) : (
            <span />
          )}

          {isMulti && (
            <button
              type="button"
              onClick={continueMulti}
              disabled={!canContinue}
              className={`${buttonClasses("primary", "lg")} disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {questions.ui.continue} <span aria-hidden="true">→</span>
            </button>
          )}

          {step === "notes" && (
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => submitNotes(true)}
                className="inline-flex h-14 items-center rounded-md px-4 font-semibold text-muted hover:text-ink"
              >
                {questions.ui.skip}
              </button>
              <button
                type="button"
                onClick={() => submitNotes(false)}
                className={buttonClasses("primary", "lg")}
              >
                {questions.ui.seeResults} <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
