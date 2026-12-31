import { CONTRACT_TRAP_RULES, SEVERITY_DEDUCTION } from "./rules.mjs";

function extractContext(text, index, matchLength) {
  const start = Math.max(0, text.lastIndexOf("\n", index) + 1);
  const nextNl = text.indexOf("\n", index + matchLength);
  const end = nextNl === -1 ? text.length : nextNl;
  const line = text.slice(start, end).trim();
  return line.length > 260 ? `${line.slice(0, 260)}...` : line;
}

export function analyzeContract(text = "") {
  const raw = String(text || "");
  const findings = [];
  const highlights = [];

  for (const rule of CONTRACT_TRAP_RULES) {
    const match = rule.pattern.exec(raw);
    if (!match) continue;

    const index = match.index;
    const matchedText = match[0];

    findings.push({
      id: rule.id,
      severity: rule.severity,
      category: rule.category,
      title: rule.title,
      matchedText,
      excerpt: extractContext(raw, index, matchedText.length),
      whyItHurts: rule.whyItHurts,
      counterClause: rule.counterClause,
      start: index,
      end: index + matchedText.length,
    });

    highlights.push({
      ruleId: rule.id,
      severity: rule.severity,
      start: index,
      end: index + matchedText.length,
    });
  }

  const totalDeduction = findings.reduce(
    (sum, f) => sum + (SEVERITY_DEDUCTION[f.severity] ?? 5),
    0,
  );
  const safetyScore = Math.max(0, 100 - totalDeduction);
  const verdict =
    safetyScore >= 85
      ? "SAFE"
      : safetyScore >= 65
        ? "CAUTION"
        : safetyScore >= 40
          ? "RISKY"
          : "DANGEROUS";

  const counts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
  const byCategory = {};
  for (const f of findings) {
    counts[f.severity] = (counts[f.severity] ?? 0) + 1;
    byCategory[f.category] = (byCategory[f.category] ?? 0) + 1;
  }

  const wordCount = raw.trim() ? raw.trim().split(/\s+/).length : 0;

  return {
    wordCount,
    safetyScore,
    verdict,
    counts,
    byCategory,
    findings,
    highlights: highlights.sort((a, b) => a.start - b.start),
  };
}

export function generateNegotiationEmail(report, recipient = "Team") {
  if (!report.findings || report.findings.length === 0) {
    return `Hi ${recipient},\n\nI reviewed the agreement and the terms look balanced and fair. I'm ready to sign and get started!\n\nBest regards,`;
  }

  const bullets = report.findings
    .map(
      (f, idx) =>
        `${idx + 1}. **${f.title} (${f.category})**\n   - Suggested revision: "${f.counterClause}"`,
    )
    .join("\n\n");

  return [
    `Subject: Quick redline suggestions before signing`,
    "",
    `Hi ${recipient},`,
    "",
    `Thanks for sending over the agreement — I'm excited to move forward. Before signing, I noticed ${report.findings.length} standard clause(s) I'd like to align on so the terms are balanced for both sides:`,
    "",
    bullets,
    "",
    "Once these adjustments are reflected, I'm ready to sign right away. Let me know if you'd like to hop on a quick 5-minute call to finalize.",
    "",
    "Best regards,",
  ].join("\n");
}
