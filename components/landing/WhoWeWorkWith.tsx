import Link from "next/link";
import { landing } from "@/content/landing";
import { Container, Eyebrow, SectionHeadline } from "@/components/Container";

export function WhoWeWorkWith() {
  const s = landing.who;
  return (
    <section aria-labelledby="who-heading" className="bg-white py-24 sm:py-32">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <SectionHeadline id="who-heading">{s.headline}</SectionHeadline>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{s.intro}</p>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
          {s.cards.map((card) => (
            <li
              key={card.practice}
              className="group relative flex flex-col rounded-xl border border-line bg-white p-7 transition-[border-color,box-shadow,transform] duration-200 focus-within:border-accent hover:-translate-y-1 hover:border-ink hover:shadow-[0_18px_40px_-24px_rgba(9,14,23,0.45)] sm:p-8"
            >
              <h3 className="font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em]">
                <Link
                  href={`/snapshot?practice=${card.practice}`}
                  className="rounded-sm after:absolute after:inset-0 after:rounded-xl"
                >
                  {card.title}
                  <span className="sr-only">: {card.cta}</span>
                </Link>
              </h3>
              <ul className="mt-6 flex-1 space-y-3.5">
                {card.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[17px] leading-snug text-ink/85">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45em] h-[0.7em] w-[0.28em] shrink-0 -skew-x-[35deg] bg-accent"
                    />
                    {b}
                  </li>
                ))}
              </ul>
              <p
                aria-hidden="true"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-accent"
              >
                {card.cta}
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
