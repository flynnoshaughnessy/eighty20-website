import { landing } from "@/content/landing";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";
import { CalendlyButton } from "@/components/CalendlyButton";
import { HeroSlashes } from "@/components/HeroSlashes";

export function ClosingCta() {
  const s = landing.closing;
  return (
    <section
      aria-labelledby="closing-heading"
      className="on-dark relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32"
    >
      <HeroSlashes
        animate={false}
        className="pointer-events-none absolute -right-[18%] -top-[30%] -z-10 hidden w-[44%] opacity-[0.07] lg:block"
        second="#FFFFFF"
      />
      <Container>
        <h2
          id="closing-heading"
          className="max-w-4xl font-display text-[clamp(2.25rem,5.5vw,4.25rem)] font-extrabold leading-[1] tracking-[-0.035em] text-balance"
        >
          {s.headline} <span className="text-muted-dark">{s.headlineSecond}</span>
        </h2>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/snapshot" size="lg">
            {s.primaryCta}
            <span aria-hidden="true">→</span>
          </ButtonLink>
          <CalendlyButton location="closing" variant="outline-light" size="lg">
            {s.secondaryCta}
          </CalendlyButton>
        </div>
      </Container>
    </section>
  );
}
