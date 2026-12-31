#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { analyzeContract, generateNegotiationEmail } from "../src/analyzer.mjs";

const args = process.argv.slice(2);
if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
  console.log(`contract-trap-xray — Fine-print, NDA & contract red-flag scanner

Usage:
  contract-trap-xray <contract.txt> [--format terminal|json|email]
`);
  process.exit(0);
}

const fmtIdx = args.indexOf("--format");
const format = fmtIdx !== -1 ? args[fmtIdx + 1] : "terminal";
const fileArg = args.find((a, idx) => !a.startsWith("-") && (fmtIdx === -1 || idx !== fmtIdx + 1));

const content = fs.readFileSync(path.resolve(process.cwd(), fileArg), "utf8");
const report = analyzeContract(content);

if (format === "json") {
  console.log(JSON.stringify(report, null, 2));
} else if (format === "email") {
  console.log(generateNegotiationEmail(report));
} else {
  console.log(`\nContract Trap X-Ray — ${fileArg}`);
  console.log("================================================");
  console.log(`Safety Score : ${report.safetyScore}/100 (${report.verdict})`);
  console.log(
    `Traps Found  : ${report.findings.length} (${report.counts.CRITICAL} CRITICAL | ${report.counts.HIGH} HIGH | ${report.counts.MEDIUM} MEDIUM | ${report.counts.LOW} LOW)\n`,
  );
  for (const f of report.findings) {
    console.log(`[${f.severity}] ${f.id} — ${f.title} (${f.category})`);
    console.log(`  Why it hurts : ${f.whyItHurts}`);
    console.log(`  Counter-fix  : ${f.counterClause}\n`);
  }
}

process.exit(report.counts.CRITICAL > 0 ? 1 : 0);
