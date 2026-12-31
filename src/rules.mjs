export const SEVERITY_DEDUCTION = {
  CRITICAL: 24,
  HIGH: 14,
  MEDIUM: 8,
  LOW: 4,
};

export const CONTRACT_TRAP_RULES = [
  {
    id: "TRAP01",
    severity: "CRITICAL",
    category: "IP Ownership",
    title: "Side-Project / Background IP Grab",
    pattern:
      /(all\s+(inventions|works|intellectual\s+property|code|ideas)[^.]{0,120}(on\s+or\s+off|outside\s+working\s+hours|whether\s+or\s+not\s+related|conceived\s+during\s+the\s+term))|(assigns?\s+all\s+right,?\s+title,?\s+and\s+interest\s+in\s+any\s+(and\s+all\s+)?(inventions|prior\s+work|background\s+ip))/i,
    whyItHurts:
      "The company or client could legally claim ownership of your personal side projects, open-source repos, or reusable tools built on your own time.",
    counterClause:
      "IP assignment applies solely to deliverables explicitly created for Client under a paid Statement of Work. Contractor retains full ownership of all pre-existing tools, libraries, and independent projects developed outside Client time and resources.",
  },
  {
    id: "TRAP02",
    severity: "CRITICAL",
    category: "Liability",
    title: "Unlimited Liability / Uncapped Indemnification",
    pattern:
      /(indemnify\s+and\s+hold\s+harmless[^.]{0,120}(any\s+and\s+all|without\s+limit|unlimited|consequential\s+damages))|(unlimited\s+liability|liability\s+shall\s+not\s+be\s+capped)/i,
    whyItHurts:
      "You could be personally liable for millions in indirect or consequential damages even on a small contract.",
    counterClause:
      "Each party's aggregate liability under this Agreement shall be capped at the total fees actually paid under the applicable Statement of Work in the preceding 12 months, excluding indirect or consequential damages.",
  },
  {
    id: "TRAP03",
    severity: "CRITICAL",
    category: "Career / Restriction",
    title: "Overbroad Non-Compete Clause",
    pattern:
      /(shall\s+not\s+(directly\s+or\s+indirectly\s+)?(compete|engage\s+in\s+any\s+competing|work\s+for\s+any\s+competitor)[^.]{0,120}(12|18|24|36|two\s+years|three\s+years|worldwide|globally))/i,
    whyItHurts:
      "Can block you from working in your own industry or taking similar freelance clients for years after leaving.",
    counterClause:
      "Remove the post-termination non-compete clause entirely; rely on standard confidentiality and narrow non-solicitation of direct accounts instead.",
  },
  {
    id: "TRAP04",
    severity: "HIGH",
    category: "Lock-In & Billing",
    title: "Silent Auto-Renewal & Strict Notice Trap",
    pattern:
      /(automatically\s+renew[^.]{0,120}(unless\s+written\s+notice|30\s+days|60\s+days|90\s+days|successive\s+(annual|one-year)\s+terms))/i,
    whyItHurts:
      "If you miss a narrow 60- or 90-day cancellation window, you are locked into paying for another full year.",
    counterClause:
      "This Agreement renews only upon mutual written confirmation (or converts to month-to-month cancelable with 15 days' email notice).",
  },
  {
    id: "TRAP05",
    severity: "HIGH",
    category: "Lock-In & Billing",
    title: "Unilateral Terms or Price Changes",
    pattern:
      /(reserves?\s+the\s+right\s+to\s+(modify|change|amend|update)\s+(these\s+terms|pricing|fees|this\s+agreement)[^.]{0,90}(at\s+any\s+time|sole\s+discretion|without\s+(prior\s+)?notice))/i,
    whyItHurts:
      "The vendor can raise prices or rewrite the rules after you're locked in without your consent.",
    counterClause:
      "Material changes to pricing or terms require at least 30 days' advance written notice and take effect only at the next renewal, with a right to terminate penalty-free.",
  },
  {
    id: "TRAP06",
    severity: "HIGH",
    category: "Lock-In & Billing",
    title: "Delayed Payment / Pay-When-Paid Trap",
    pattern:
      /(net[\s-]*(60|90|120)|within\s+(60|90|120)\s+days\s+of\s+invoice|contingent\s+upon\s+(receipt\s+of\s+)?payment\s+from\s+(the\s+)?(end\s+)?client|pay[\s-]*when[\s-]*paid)/i,
    whyItHurts:
      "Shifts client cash-flow risk onto you—if their end client never pays them, they can refuse to pay you for work already completed.",
    counterClause:
      "Invoices are due Net-15 from receipt and are not contingent on Client receiving payment from any third party. Late balances accrue 1.5% monthly interest.",
  },
  {
    id: "TRAP07",
    severity: "HIGH",
    category: "Privacy & AI Rights",
    title: "Perpetual Royalty-Free Content / AI Training License",
    pattern:
      /(worldwide,?\s+(non-exclusive,?\s+)?perpetual,?\s+irrevocable[^.]{0,120}(royalty-free|sublicensable|train|machine\s+learning|artificial\s+intelligence|commercialize))/i,
    whyItHurts:
      "Grants the platform permanent, irreversible rights to reuse, sublicense, or train AI models on your private data or content forever.",
    counterClause:
      "Customer grants Provider a limited, revocable license strictly to host and process Customer Data solely to deliver the Service, with an explicit opt-out from AI/ML model training.",
  },
  {
    id: "TRAP08",
    severity: "HIGH",
    category: "Disputes",
    title: "Mandatory Binding Arbitration & Class-Action Waiver",
    pattern:
      /(binding\s+arbitration[^.]{0,120}(waiv(e|es|ing)\s+(any\s+)?right\s+to\s+(a\s+)?(jury\s+trial|class\s+action)))|(waiv(e|es)\s+any\s+right\s+to\s+participate\s+in\s+a\s+class\s+action)/i,
    whyItHurts:
      "Forces private arbitration (often expensive and vendor-friendly) and strips your right to join a class action or go to public court.",
    counterClause:
      "Disputes not resolved informally within 30 days may be brought in small claims court or a court of competent jurisdiction without mandatory arbitration.",
  },
  {
    id: "TRAP09",
    severity: "MEDIUM",
    category: "Termination",
    title: "Termination for Convenience Without Kill Fee",
    pattern:
      /(may\s+terminate\s+(this\s+agreement\s+)?(immediately|at\s+any\s+time)\s+for\s+convenience[^.]{0,100}(without\s+(penalty|further\s+obligation|liability|notice)))/i,
    whyItHurts:
      "The client can cancel mid-project after you turned down other work, leaving you with uncompensated downtime.",
    counterClause:
      "Termination for convenience requires 14 days' written notice plus payment for all work completed to date and a 25% kill fee on remaining committed milestones.",
  },
  {
    id: "TRAP10",
    severity: "MEDIUM",
    category: "Confidentiality",
    title: "Perpetual / Indefinite NDA Obligation",
    pattern:
      /(confidentiality\s+obligations?\s+shall\s+(survive|continue|remain\s+in\s+effect)\s+(in\s+perpetuity|indefinitely|forever))/i,
    whyItHurts:
      "Binds you to track and protect routine business info forever instead of a standard 2–5 year window.",
    counterClause:
      "Confidentiality obligations shall survive for three (3) years following termination, except for bona fide trade secrets protected under applicable law.",
  },
  {
    id: "TRAP11",
    severity: "MEDIUM",
    category: "Career / Restriction",
    title: "Overbroad Non-Solicitation Clause",
    pattern:
      /(shall\s+not\s+solicit[^.]{0,100}(any\s+(customer|client|prospect|employee|contractor))[^.]{0,80}(24\s+months|36\s+months|two\s+years|three\s+years))/i,
    whyItHurts:
      "Broadly blocks you from working with even cold prospects or public contacts of the company for 2–3 years.",
    counterClause:
      "Limit non-solicitation to 12 months and strictly to named clients with whom Contractor had direct, material contact during the engagement.",
  },
  {
    id: "TRAP12",
    severity: "LOW",
    category: "Disputes",
    title: "Exclusive Foreign Jurisdiction / Venue Waiver",
    pattern:
      /(exclusive\s+jurisdiction\s+of\s+the\s+courts\s+(located\s+)?in[^.]{0,80}(waiv(e|es|ing)\s+any\s+objection\s+to\s+(venue|inconvenient\s+forum)))/i,
    whyItHurts:
      "Forces you to hire lawyers and litigate in a distant jurisdiction if a dispute arises.",
    counterClause:
      "Governing law and venue shall be the defendant's principal place of business or resolved remotely via mutually agreed mediation.",
  },
];
