/**
 * Proof section — case study + testimonial.
 * TODO: replace the placeholders with a real client story, then set `enabled: true`.
 * While `enabled` is false the section is not rendered at all.
 * Set `caseStudy` or `testimonial` to null to show only one of them.
 */

export type CaseStudy = {
  clientName: string;
  practiceType: string;
  problem: string;
  whatWeDid: string;
  results: { metric: string; label: string }[];
};

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  firm: string;
};

export const proof: {
  enabled: boolean;
  caseStudy: CaseStudy | null;
  testimonial: Testimonial | null;
} = {
  enabled: false,

  caseStudy: {
    clientName: "Client name",
    practiceType: "Personal injury law firm",
    problem:
      "New inquiries waited hours for a callback, and intake ran on paper forms and phone tag.",
    whatWeDid:
      "Instant text and email follow-up, an online intake flow connected to their case management system, and automated status updates.",
    results: [
      { metric: "3 min", label: "average response time to new leads" },
      { metric: "+32%", label: "consultations booked" },
      { metric: "10 hrs", label: "saved per week on intake" },
    ],
  },

  testimonial: {
    quote:
      "They found the handful of changes that actually mattered and built them for us. Our front desk finally has breathing room.",
    name: "Client name",
    title: "Title",
    firm: "Firm name",
  },
};
