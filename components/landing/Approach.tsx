import Link from "next/link";
import { landing } from "@/content/landing";
import { Container, Eyebrow, SectionHeadline } from "@/components/Container";

export function Approach() {
  const s = landing.approach;
  return (
    <section aria-labelledby="approach-heading" className="bg-mist py-24 sm:py-32">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <SectionHeadline id="approach-heading">{s.headline}</SectionHeadline>
        </div>

        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-14">
          {s.steps.map((step) => (
            <li key={step.number} className="border-t-2 border-ink pt-7">
              <p className="font-display text-sm font-bold tracking-[0.14em] text-accent">
                {step.number}
              </p>
              <h3 className="mt-3 font-display text-[2.5rem] font-extrabold leading-none tracking-[-0.035em] sm:text-5xl">
                {step.title}
              </h3>
              <p className="mt-5 text-[17px] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <Link
          href="/snapshot"
          className="mt-16 inline-flex items-center gap-2 rounded-sm text-lg font-semibold text-ink underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent"
        >
          {s.cta}
          <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </section>
  );
}
