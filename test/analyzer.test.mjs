import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { analyzeContract, generateNegotiationEmail } from "../src/analyzer.mjs";

const readEx = (name) => fs.readFileSync(path.resolve("examples", name), "utf8");

test("flags critical traps in predatory freelance contract and lowers safety score", () => {
  const report = analyzeContract(readEx("predatory-freelance.txt"));
  const ids = new Set(report.findings.map((f) => f.id));

  assert.ok(ids.has("TRAP01"), "expected side-project IP grab");
  assert.ok(ids.has("TRAP02"), "expected unlimited liability");
  assert.ok(ids.has("TRAP06"), "expected Net-90 / pay-when-paid");
  assert.ok(ids.has("TRAP09"), "expected no kill-fee termination");
  assert.ok(ids.has("TRAP11"), "expected non-solicitation overreach");
  assert.equal(report.verdict, "DANGEROUS");
  assert.ok(report.safetyScore < 40);
});

test("flags job offer non-compete, perpetual NDA, and arbitration waiver", () => {
  const report = analyzeContract(readEx("tech-job-offer.txt"));
  const ids = new Set(report.findings.map((f) => f.id));
  assert.ok(ids.has("TRAP01"));
  assert.ok(ids.has("TRAP03"));
  assert.ok(ids.has("TRAP08"));
  assert.ok(ids.has("TRAP10"));
});

test("flags AI SaaS ToS perpetual AI training license and silent auto-renewal", () => {
  const report = analyzeContract(readEx("ai-saas-tos.txt"));
  const ids = new Set(report.findings.map((f) => f.id));
  assert.ok(ids.has("TRAP04"));
  assert.ok(ids.has("TRAP05"));
  assert.ok(ids.has("TRAP07"));
  assert.ok(ids.has("TRAP12"));
});

test("fair freelance contract scores 100/100 SAFE and generates clean email", () => {
  const report = analyzeContract(readEx("fair-freelance.txt"));
  assert.equal(report.safetyScore, 100);
  assert.equal(report.verdict, "SAFE");
  assert.equal(report.findings.length, 0);

  const email = generateNegotiationEmail(report, "Alex");
  assert.ok(email.includes("ready to sign"));
});
