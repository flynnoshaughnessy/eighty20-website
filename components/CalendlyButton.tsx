"use client";

import type { ReactNode } from "react";
import { site } from "@/config/site";
import { track } from "@/lib/track";
import { ButtonLink, type ButtonSize, type ButtonVariant } from "@/components/ButtonLink";

export type CalendlyLocation = "hero" | "nav" | "results" | "footer" | "closing";

/** Calendly URL with optional name/email prefill. */
export function calendlyHref(prefill?: { name?: string; email?: string }) {
  const url = new URL(site.calendlyUrl);
  if (prefill?.name) url.searchParams.set("name", prefill.name);
  if (prefill?.email) url.searchParams.set("email", prefill.email);
  return url.toString();
}

type Props = {
  location: CalendlyLocation;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  prefill?: { name?: string; email?: string };
  /** Extra tracking hook (e.g. hero secondary CTA). */
  onClick?: () => void;
};

export function CalendlyButton({ location, prefill, onClick, ...rest }: Props) {
  return (
    <ButtonLink
      {...rest}
      external
      href={calendlyHref(prefill)}
      onClick={() => {
        onClick?.();
        track("calendly_click", { location, prefilled: Boolean(prefill?.email) });
      }}
    />
  );
}
