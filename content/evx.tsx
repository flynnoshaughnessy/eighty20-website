import type { ReactNode } from "react";

/**
 * EVX Advisory packages and FAQ. These descriptions are the authoritative commercial terms.
 * Edit prices and terms here; the homepage renders them as expandable rows.
 */
export type Package = {
  name: string;
  hint: string;
  price: string;
  terms: ReactNode;
  details: ReactNode[];
};

export const packages: Package[] = [
  {
    name: "EVX Audit",
    hint: "Your top five priorities",
    price: "$2,499",
    terms: <>Fixed &middot; About 2 weeks</>,
    details: [
      "We interview key staff and review intake, scheduling, billing, follow-up and the software you pay for. You get five ranked recommendations in writing and a 60-minute call to review them.",
    ],
  },
  {
    name: "EVX Blueprint",
    hint: "A 90-day plan with costs",
    price: "$4,999",
    terms: <>Includes Audit &middot; 3&ndash;4 weeks</>,
    details: [
      "This fixed fee covers the Audit, current and proposed workflow maps, tool and vendor recommendations, and two review sessions. Each change in the plan includes cost, effort and expected return.",
    ],
  },
  {
    name: "EVX Build",
    hint: "Implementation and tracking",
    price: "From $7,499",
    terms: <>After Audit or Blueprint &middot; 4&ndash;12 weeks</>,
    details: [
      "We quote the work after your Audit or Blueprint. Your Audit fee goes toward the Build. Work can include online booking, follow-up, reminders, billing cleanup or removing duplicate subscriptions. We check progress and compare key numbers before and after.",
      <>
        <strong>Optional EVX Care &middot; $999/month.</strong> The first month is free with every Build, followed by a
        three-month paid minimum if you continue, then month to month. Includes maintenance, monitoring, a monthly
        30-minute review and up to four hours of changes each month. Unused hours expire. Extra time is $250/hour.
      </>,
    ],
  },
  {
    name: "EVX Advisor",
    hint: "Ongoing advice after Audit or Blueprint",
    price: "$1,499/month",
    terms: "3-month minimum",
    details: [
      "Two 60-minute strategy calls per month, quarterly performance reviews and advice on vendors, software, hiring and pricing. We reply to emails and texts within two business days. Implementation is separate.",
    ],
  },
  {
    name: "EVX Project",
    hint: "You already know what you need",
    price: "$250/hour",
    terms: <>10-hour minimum &middot; $2,500</>,
    details: [
      "Skip the Audit. We work from your written requirements and update you at each milestone. Prepay in blocks of at least ten hours or ask for a fixed quote once the scope is clear.",
    ],
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Is technical experience required?",
    a: "No. Show us how your team handles a typical day. We’ll explain the options, costs and trade-offs in plain language.",
  },
  {
    q: "How long does it take?",
    a: "Allow about two weeks for an Audit or three to four weeks for a Blueprint including the Audit. A Build typically takes another four to twelve weeks, depending on scope.",
  },
  {
    q: "What tools do you use?",
    a: "We start with your scheduling, intake and billing software. If you need another tool, We’ll explain what it adds and what it costs before you commit.",
  },
];
