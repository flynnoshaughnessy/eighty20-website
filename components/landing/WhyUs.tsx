import { landing } from "@/content/landing";
import { Container, Eyebrow, SectionHeadline } from "@/components/Container";

export function WhyUs() {
  const s = landing.why;
  return (
    <section aria-labelledby="why-heading" className="bg-white py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <SectionHeadline id="why-heading">{s.headline}</SectionHeadline>
        </div>

        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {s.points.map((p) => (
            <li key={p.title}>
              <span
                aria-hidden="true"
                className="mb-5 block h-6 w-2.5 -skew-x-[35deg] bg-accent"
              />
              <h3 className="font-display text-2xl font-extrabold leading-tight tracking-[-0.025em]">
                {p.title}
              </h3>
              <p className="mt-3 text-[17px] leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
