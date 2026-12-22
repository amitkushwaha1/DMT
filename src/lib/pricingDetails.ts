export type ComparisonRow = { label: string; values: (string | boolean)[] };

export const planComparison: ComparisonRow[] = [
  { label: "Monthly fee", values: ["$2,500", "$6,500", "from $12,000"] },
  { label: "Channels covered", values: ["One", "Search + AI + content + PR", "Full stack, multi-market"] },
  { label: "Technical SEO", values: [true, true, true] },
  { label: "Content pieces", values: ["2 / month", "6 / month", "Custom"] },
  { label: "AI visibility tracking", values: [false, true, true] },
  { label: "Digital PR & links", values: ["4 / quarter", "Ongoing", "Dedicated team"] },
  { label: "CRO testing", values: [false, "Every 4 weeks", "Continuous"] },
  { label: "Reporting", values: ["Monthly", "Monthly + live dashboard", "Exec pack + board review"] },
  { label: "Named strategist", values: [true, true, "Strategist + pod"] },
  { label: "Migration & release QA", values: [false, false, true] },
  { label: "Initial term", values: ["90 days", "90 days", "90 days"] },
  { label: "After initial term", values: ["Monthly, 30-day notice", "Monthly, 30-day notice", "Monthly, 30-day notice"] },
];

export const pricingGuarantees = [
  { title: "Flat fees, no percentage of spend", body: "Our incentive is the outcome, not a bigger media budget." },
  { title: "Scope in writing before kickoff", body: "Deliverables, timeline and fee agreed before any work starts." },
  { title: "No long-term contracts", body: "Monthly after the first 90 days, with 30 days' notice either way." },
  { title: "Tools at cost", body: "Licences passed through with no markup, and they stay in your accounts." },
];

export const pricingProcess = [
  { title: "Scope brief", body: "30 minutes on the goal, the constraint and the current setup." },
  { title: "Written proposal", body: "Deliverables, timeline and fixed pricing within two business days." },
  { title: "Kickoff", body: "Access, audit and an approved 90-day roadmap before execution." },
  { title: "Monthly review", body: "A written readout, a live dashboard and a written review." },
];
