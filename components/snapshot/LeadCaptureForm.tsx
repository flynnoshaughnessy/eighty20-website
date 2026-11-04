"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import type { Answers, SnapshotResult } from "@/lib/types";
import type { LeadRequest } from "@/lib/lead";
import { getAttribution } from "@/lib/utm";
import { HONEYPOT_FIELD, isValidEmail } from "@/lib/validation";
import { track } from "@/lib/track";
import { buttonClasses } from "@/components/ButtonLink";
import { results as copy } from "@/content/results";

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<"firstName" | "email" | "consent", string>>;

const inputClass =
  "h-12 w-full rounded-md border-2 bg-white px-4 text-[17px] text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus-visible:outline-none";

export function LeadCaptureForm({
  answers,
  result,
  onContactChange,
}: {
  answers: Answers;
  result: SnapshotResult;
  onContactChange: (c: { name?: string; email?: string }) => void;
}) {
  const id = useId();
  const f = copy.form;
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [practiceName, setPracticeName] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const firstNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  function updateContact(name: string, mail: string) {
    onContactChange({
      name: name.trim() || undefined,
      email: isValidEmail(mail) ? mail.trim() : undefined,
    });
  }

  function validate(): FieldErrors {
    const e: FieldErrors = {};
    if (!firstName.trim()) e.firstName = f.errors.firstName;
    if (!isValidEmail(email)) e.email = f.errors.email;
    if (!consent) e.consent = f.errors.consent;
    return e;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (status === "submitting") return;
    const e = validate();
    setErrors(e);
    if (e.firstName) return firstNameRef.current?.focus();
    if (e.email) return emailRef.current?.focus();
    if (e.consent) return consentRef.current?.focus();

    setStatus("submitting");
    setServerError("");

    const payload: LeadRequest = {
      firstName: firstName.trim(),
      email: email.trim(),
      practiceName: practiceName.trim(),
      consent,
      answers,
      result,
      attribution: getAttribution(),
      pageUrl: window.location.href,
      submittedAt: new Date().toISOString(),
      [HONEYPOT_FIELD]: honeypot,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setStatus("success");
      track("lead_submit", { status: "success" });
    } catch (err) {
      setStatus("error");
      setServerError(f.errorGeneric);
      track("lead_submit", { status: "fail", reason: err instanceof Error ? err.message : "unknown" });
    }
  }

  if (status === "success") {
    return (
      <section
        aria-live="polite"
        className="rounded-xl border-2 border-accent bg-accent/[0.05] p-7 sm:p-9"
      >
        <h2 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.03em]">
          {f.successHeading.replace("{name}", firstName.trim())}
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          {f.successBody.replace("{email}", email.trim())}
        </p>
      </section>
    );
  }

  const errId = (k: keyof FieldErrors) => `${id}-${k}-error`;
  const border = (k: keyof FieldErrors) => (errors[k] ? "border-red-700" : "border-line");

  return (
    <section aria-labelledby={`${id}-heading`} className="rounded-xl bg-mist p-7 sm:p-9">
      <h2 id={`${id}-heading`} className="font-display text-3xl font-extrabold leading-tight tracking-[-0.03em]">
        {f.heading}
      </h2>
      <p className="mt-3 leading-relaxed text-muted">{f.body}</p>

      <form noValidate onSubmit={onSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-first`} className="mb-2 block font-semibold">
            {f.firstName}
          </label>
          <input
            ref={firstNameRef}
            id={`${id}-first`}
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            maxLength={80}
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              updateContact(e.target.value, email);
              if (errors.firstName) setErrors({ ...errors, firstName: undefined });
            }}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? errId("firstName") : undefined}
            className={`${inputClass} ${border("firstName")}`}
          />
          {errors.firstName && (
            <p id={errId("firstName")} className="mt-2 text-sm font-medium text-red-700">
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="mb-2 block font-semibold">
            {f.email}
          </label>
          <input
            ref={emailRef}
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              updateContact(firstName, e.target.value);
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            onBlur={() => {
              if (email && !isValidEmail(email)) setErrors({ ...errors, email: f.errors.email });
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errId("email") : undefined}
            className={`${inputClass} ${border("email")}`}
          />
          {errors.email && (
            <p id={errId("email")} className="mt-2 text-sm font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-practice`} className="mb-2 block font-semibold">
            {f.practiceName} <span className="font-normal text-muted">{f.optional}</span>
          </label>
          <input
            id={`${id}-practice`}
            name="practiceName"
            type="text"
            autoComplete="organization"
            maxLength={120}
            value={practiceName}
            onChange={(e) => setPracticeName(e.target.value)}
            className={`${inputClass} border-line`}
          />
        </div>

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
          <label htmlFor={`${id}-hp`}>Leave this field empty</label>
          <input
            id={`${id}-hp`}
            name={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              ref={consentRef}
              type="checkbox"
              name="consent"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (errors.consent) setErrors({ ...errors, consent: undefined });
              }}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? errId("consent") : undefined}
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[var(--brand-accent)]"
            />
            <span className="leading-snug">{f.consent}</span>
          </label>
          {errors.consent && (
            <p id={errId("consent")} className="mt-2 text-sm font-medium text-red-700">
              {errors.consent}
            </p>
          )}
          <p className="mt-3 text-sm text-muted">
            {f.privacyPrefix}{" "}
            <Link href="/privacy" target="_blank" className="rounded-sm underline underline-offset-2 hover:text-ink">
              {f.privacyLink}
            </Link>
            .
          </p>
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            aria-busy={status === "submitting"}
            className={`${buttonClasses("primary", "lg")} w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto`}
          >
            {status === "submitting" && (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 animate-spin" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            )}
            {status === "submitting" ? f.submitting : f.submit}
          </button>
          <div aria-live="assertive">
            {status === "error" && (
              <p role="alert" className="mt-4 font-medium text-red-700">
                {serverError}
              </p>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}
