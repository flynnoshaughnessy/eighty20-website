"use client";

import { landing } from "@/content/landing";
import { track } from "@/lib/track";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";
import { CalendlyButton } from "@/components/CalendlyButton";
import { HeroSlashes } from "@/components/HeroSlashes";

/** Renders each line of the headline (split on "\n") on its own row. */
function Headline({ text, accent }: { text: string; accent: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className={lines.length > 1 ? "block" : undefined}>
          <HeadlineLine text={line} accent={accent} />
          {i < lines.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

/** Splits a headline line so the accent words get the purple slash underline. */
function HeadlineLine({ text, accent }: { text: string; accent: string }) {
  const i = accent ? text.indexOf(accent) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="relative inline-block whitespace-nowrap">
        <span className="relative z-10">{accent}</span>
        <span
          aria-hidden="true"
          className="absolute inset-x-[-0.04em] bottom-[0.02em] z-0 h-[0.16em] -skew-x-[35deg] bg-accent"
        />
      </span>
      {text.slice(i + accent.length)}
    </>
  );
}

export function Hero() {
  const h = landing.hero;
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="on-dark relative isolate overflow-hidden bg-ink text-white"
    >
      <HeroSlashes className="pointer-events-none absolute -bottom-[6%] -right-[22%] -z-10 w-[88%] sm:-right-[12%] sm:w-[62%] lg:bottom-auto lg:-right-[6%] lg:top-[34%] lg:w-[46%] xl:top-[30%]" />

      <Container className="pb-[62vw] pt-32 sm:pb-[44vw] sm:pt-40 lg:min-h-[min(92vh,880px)] lg:pb-36 lg:pt-48">
        <p className="rise-in mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-muted-dark">
          {h.eyebrow}
        </p>
        <h1
          id="hero-heading"
          className="rise-in max-w-[13ch] font-display text-[clamp(2.75rem,8.4vw,6.75rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-balance"
        >
          <Headline text={h.headline} accent={h.headlineAccent} />
        </h1>
        <p className="rise-in mt-7 max-w-xl text-lg leading-relaxed text-muted-dark [animation-delay:80ms] sm:text-xl">
          {h.subhead}
        </p>

        <div className="rise-in mt-10 flex flex-col gap-4 [animation-delay:160ms] sm:flex-row sm:items-start">
          <div className="flex flex-col">
            <ButtonLink
              href="/snapshot"
              size="lg"
              onClick={() => track("hero_cta_click", { cta: "primary" })}
            >
              {h.primaryCta}
              <span aria-hidden="true">→</span>
            </ButtonLink>
            <p className="mt-3 text-sm text-muted-dark sm:text-center">{h.primaryHelper}</p>
          </div>
          <CalendlyButton
            location="hero"
            variant="outline-light"
            size="lg"
            onClick={() => track("hero_cta_click", { cta: "secondary" })}
          >
            {h.secondaryCta}
          </CalendlyButton>
        </div>
      </Container>
    </section>
  );
}
