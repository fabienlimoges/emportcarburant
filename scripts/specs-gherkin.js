// Generates one .feature file per OpenSpec spec given as argument, so that its scenarios can be run.
// The spec stays the only source: the output is git-ignored and must not be edited.
// Fails when a requirement has no identifier (FLEET-001 ...) or when two requirements share one.
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const OUT = "e2e/features";
const specIds = process.argv.slice(2);
if (!specIds.length) throw new Error("Usage: node scripts/specs-gherkin.js <spec id>...");

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const seen = new Set();

for (const specId of specIds) {
  const spec = JSON.parse(execFileSync("npx", ["openspec", "show", specId, "--type", "spec", "--json"],
    { encoding: "utf8" }));
  const out = [`# Generated from openspec/specs/${specId}/spec.md, do not edit`, `Feature: ${specId}`, ""];
  for (const { name, scenarios } of spec.requirements) {
    const id = /^[A-Z]+-\d{3}\b/.exec(name)?.[0];
    if (!id) throw new Error(`${specId}: requirement without identifier: "${name}"`);
    if (seen.has(id)) throw new Error(`${specId}: duplicate identifier ${id}`);
    seen.add(id);
    out.push(`  Rule: ${name}`, "");
    for (const scenario of scenarios) {
      out.push(`    @${id}`, `    Scenario: ${scenario.name}`);
      for (const line of scenario.rawText.split("\n").filter(l => l.trim())) {
        const step = /^\s*- \*\*(GIVEN|WHEN|THEN|AND|BUT)\*\* (.+)$/.exec(line);
        // A line that is not a step would silently disappear from the test
        if (!step) throw new Error(`${id}, scenario "${scenario.name}": not a step: "${line}"`);
        out.push(`      ${step[1][0]}${step[1].slice(1).toLowerCase()} ${step[2]}`);
      }
      out.push("");
    }
  }
  writeFileSync(`${OUT}/${specId.replaceAll("/", "-")}.feature`, out.join("\n"));
}
console.log(`${OUT}: ${specIds.length} spec(s), ${seen.size} requirements`);
