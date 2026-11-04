import { landing } from "@/content/landing";
import { proof } from "@/content/proof";
import { Container, Eyebrow, SectionHeadline } from "@/components/Container";

/** Renders nothing at all unless proof.enabled is true. */
export function Proof() {
  if (!proof.enabled || (!proof.caseStudy && !proof.testimonial)) return null;
  const { caseStudy, testimonial } = proof;
  const s = landing.proof;

  return (
    <section aria-labelledby="proof-heading" className="bg-mist py-24 sm:py-32">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <SectionHeadline id="proof-heading">{s.headline}</SectionHeadline>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {caseStudy && (
            <article
              className={`rounded-xl bg-white p-8 sm:p-10 ${testimonial ? "lg:col-span-3" : "lg:col-span-5"}`}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
                {caseStudy.practiceType}
              </p>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em]">
                {caseStudy.clientName}
              </h3>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="font-semibold">The problem</dt>
                  <dd className="mt-1 leading-relaxed text-muted">{caseStudy.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold">What we did</dt>
                  <dd className="mt-1 leading-relaxed text-muted">{caseStudy.whatWeDid}</dd>
                </div>
              </dl>
              <ul className="mt-8 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
                {caseStudy.results.map((r) => (
                  <li key={r.label}>
                    <p className="font-display text-4xl font-extrabold tracking-[-0.03em]">{r.metric}</p>
                    <p className="mt-1 text-sm leading-snug text-muted">{r.label}</p>
                  </li>
                ))}
              </ul>
            </article>
          )}

          {testimonial && (
            <figure
              className={`on-dark flex flex-col justify-between rounded-xl bg-ink p-8 text-white sm:p-10 ${
                caseStudy ? "lg:col-span-2" : "lg:col-span-5"
              }`}
            >
              <blockquote className="font-display text-2xl font-bold leading-snug tracking-[-0.02em]">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-8 border-t border-white/15 pt-6">
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-dark">
                  {testimonial.title}, {testimonial.firm}
                </p>
              </figcaption>
            </figure>
          )}
        </div>
      </Container>
    </section>
  );
}
