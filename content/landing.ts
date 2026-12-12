import { site } from "@/config/site";
import type { Practice } from "@/lib/types";

/**
 * All landing-page copy — FIRST DRAFT. Edit here; components just render it.
 * Use `site.name` / `site.shortName` instead of typing the brand name.
 */

export const landing = {
  nav: {
    bookCall: "Book a call",
    snapshot: "Get your free snapshot",
    snapshotShort: "Free snapshot",
  },

  hero: {
    eyebrow: "Automation · AI · Operations",
    /** "\n" starts a new line in the headline. */
    headline: "More clients.\nLess admin.\nSame team.",
    /** Words in the headline that get the purple slash underline. */
    headlineAccent: "Same team.",
    subhead:
      "We find the few changes that matter most, from how leads get answered to how appointments get booked, and build the systems that make them stick.",
    primaryCta: "Get your free 80/20 snapshot",
    primaryHelper: "5 questions · 2 minutes · instant results",
    secondaryCta: "Book a 30-min discovery call",
  },

  who: {
    eyebrow: "Who we work with",
    headline: "Built for independent practices.",
    intro:
      "We focus on three kinds of practices, so we already know where the time and revenue leaks hide.",
    cards: [
      {
        practice: "law",
        title: "Law Firms",
        bullets: [
          "Faster intake and lead follow-up",
          "Automated client updates that cut status calls",
          "More signed matters from the leads you already get",
        ],
        cta: "Get your law firm snapshot",
      },
      {
        practice: "chiro",
        title: "Chiropractors",
        bullets: [
          "Fewer no-shows and late cancels",
          "Automatic reactivation of past patients",
          "Online intake that starts visits on time",
        ],
        cta: "Get your chiropractic snapshot",
      },
      {
        practice: "dental",
        title: "Dental Practices",
        bullets: [
          "A fuller hygiene schedule through automated recall",
          "More 5-star reviews, on autopilot",
          "Less front-desk time on insurance checks",
        ],
        cta: "Get your dental snapshot",
      },
    ] satisfies { practice: Practice; title: string; bullets: string[]; cta: string }[],
  },

  approach: {
    eyebrow: "The 80/20 approach",
    headline: "Fix the few things that move everything.",
    steps: [
      {
        number: "01",
        title: "Audit",
        body: "We map how new clients reach you, how work flows through your team, and where time and revenue leak out.",
      },
      {
        number: "02",
        title: "Blueprint",
        body: "We rank every fix by impact and effort, then pick the few that matter most. No 40-page wish lists.",
      },
      {
        number: "03",
        title: "Build",
        body: "We implement it: automations, AI assistants, faster follow-up, and website rebuilds, connected to the tools you already use.",
      },
    ],
    cta: "Start with a free snapshot",
  },

  why: {
    eyebrow: `Why ${site.shortName}`,
    headline: "Big-company rigor. Small-practice speed.",
    points: [
      {
        title: "Enterprise-grade process design",
        body: "The same methods used to run global operations, sized for independent practices.",
      },
      {
        title: "11+ years building customer technology",
        body: "Designing workflow automation and the systems behind customer journeys at global scale.",
      },
      {
        title: "Lean, SAFe, and Scrum certified",
        body: "A disciplined way to find waste and ship improvements in short cycles.",
      },
      {
        title: "We build what we recommend",
        body: "No deck-and-disappear. We stay through implementation and make it work.",
      },
    ],
  },

  proof: {
    eyebrow: "Results",
    headline: "What changes when you fix the 20%.",
  },

  closing: {
    headline: "Not sure where to start?",
    headlineSecond: "That's what the snapshot is for.",
    primaryCta: "Get your free 80/20 snapshot",
    secondaryCta: "Book a 30-min discovery call",
  },

  footer: {
    blurb: site.description,
    contactLabel: "Contact",
    bookCall: "Book a call",
    privacy: "Privacy",
  },
} as const;
