"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { landing } from "@/content/landing";
import { Logo } from "@/components/Logo";
import { ButtonLink } from "@/components/ButtonLink";
import { CalendlyButton } from "@/components/CalendlyButton";

const NAV_HEIGHT = 72;

/**
 * Sticky nav. With `overHero`, it starts transparent with the light logo over the
 * ink hero (#hero) and switches to white + dark logo once the hero scrolls past.
 */
export function Nav({ overHero = false }: { overHero?: boolean }) {
  const [solid, setSolid] = useState(!overHero);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overHero) return;
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting), {
      rootMargin: `-${NAV_HEIGHT}px 0px 0px 0px`,
    });
    io.observe(hero);
    // While still over the hero but scrolled, give the nav an ink backdrop so
    // the headline doesn't run underneath the logo.
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [overHero]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-200 ${
        solid
          ? "bg-white shadow-[0_1px_0_0_var(--brand-line)]"
          : `on-dark ${scrolled ? "bg-ink/95 shadow-[0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur" : "bg-transparent"}`
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link href="/" className="relative block shrink-0 rounded-sm" aria-label={`${site.name} home`}>
          {/* Both logos are rendered; we cross-fade so there's no flash on swap. */}
          <span className={`block transition-opacity duration-200 ${solid ? "opacity-0" : "opacity-100"}`} aria-hidden={solid}>
            <Logo variant="light" width={160} preload className="w-[132px] sm:w-[160px]" />
          </span>
          <span
            className={`absolute inset-0 block transition-opacity duration-200 ${solid ? "opacity-100" : "opacity-0"}`}
            aria-hidden={!solid}
          >
            <Logo variant="dark" width={160} className="w-[132px] sm:w-[160px]" />
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <CalendlyButton location="nav" variant={solid ? "outline" : "outline-light"}>
              {landing.nav.bookCall}
            </CalendlyButton>
          </div>
          <ButtonLink href="/snapshot">
            <span className="sm:hidden">{landing.nav.snapshotShort}</span>
            <span className="hidden sm:inline">{landing.nav.snapshot}</span>
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}
