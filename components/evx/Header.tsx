"use client";

import { useEffect, useRef, useState } from "react";
import { Wordmark } from "./Wordmark";

const links = [
  ["#process", "How it works"],
  ["#about", "About"],
  ["#pricing", "Pricing"],
  ["#faq", "FAQ"],
] as const;

/** Site header. On narrow screens the nav collapses behind the Menu button (Escape closes it). */
export function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header id="top">
      <a href="#top">
        <Wordmark />
      </a>
      <button ref={button} type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>
        Menu
      </button>
      <nav id="nav" aria-label="Main" className={open ? "open" : undefined} onClick={() => setOpen(false)}>
        {links.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
