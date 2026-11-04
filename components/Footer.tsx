import Link from "next/link";
import { site } from "@/config/site";
import { landing } from "@/content/landing";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { CalendlyButton } from "@/components/CalendlyButton";
import { CurrentYear } from "@/components/CurrentYear";

export function Footer() {
  const f = landing.footer;
  return (
    <footer className="on-dark border-t border-white/10 bg-ink text-white">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="inline-block rounded-sm" aria-label={`${site.name} home`}>
              <Logo variant="light" width={170} />
            </Link>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-dark">{f.blurb}</p>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-dark">
              {f.contactLabel}
            </p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="rounded-sm text-lg font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              {site.contactEmail}
            </a>
            <CalendlyButton location="footer" variant="outline-light">
              {f.bookCall}
            </CalendlyButton>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {site.name}
          </p>
          <Link href="/privacy" className="rounded-sm underline-offset-4 hover:text-white hover:underline">
            {f.privacy}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
