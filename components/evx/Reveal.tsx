"use client";

import { useEffect } from "react";

const targets =
  ".hero+section>div,.issues li,#process>.label,#process>h2,.process article,#process+section>.label,#process+section>h2,.example,.about>*,#pricing>.label,#pricing>.row,section details,.promise>*,.faq>div:first-child,.closing>*";

/**
 * One-time reveals below the hero: elements rise 13px over 620ms, 55ms stagger capped at 160ms.
 * Only elements still below the fold are animated, so content is readable without JS.
 */
export function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        let delay = 0;
        for (const item of entries) {
          if (!item.isIntersecting) continue;
          const node = item.target as HTMLElement;
          observer.unobserve(node);
          if (item.boundingClientRect.top < 0 || node.matches(":focus-within")) continue;
          node.style.setProperty("--wait", Math.min(160, delay) + "ms");
          node.classList.add("arriving");
          node.addEventListener("animationend", () => node.classList.remove("arriving"), { once: true });
          delay += 55;
        }
      },
      { rootMargin: "0px 0px -3% 0px" },
    );
    document.querySelectorAll(targets).forEach((node) => {
      if (node.getBoundingClientRect().top >= innerHeight) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
