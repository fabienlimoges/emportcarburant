// Builds dist/specs/index.html: every main spec of openspec/specs in one page, published with the app,
// in the reading order below, with numbered sections and without scenarios.
// Run it after the app build, which empties dist.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { marked } from "marked";

const ROOT = "openspec/specs";
const OUT = "dist/specs";

// Reading order and titles. A path is either a domain folder (heading only) or a spec.
// Specs missing from this list are appended at the end under their id.
const SECTIONS = [
  ["flotte", "Fleet"],
  ["trajet", "Route"],
  ["trajet/saisie-etapes", "Leg input"],
  ["trajet/distance-indicative", "Indicative distance"],
  ["trajet/carte", "Route map"],
  ["carburant", "Fuel"],
  ["carburant/consommation-etape", "Leg consumption"],
  ["carburant/supplements-etape-3", "Additional fuel for leg 3"],
  ["carburant/bilan-emport", "Fuel summary"],
  ["indicateurs-pilote", "Pilot indicators"],
  ["referentiel-aerodromes", "Aerodrome database"],
  ["divers", "Miscellaneous"],
  ["divers/edition-vol", "Reset and printing"],
  ["divers/theme", "Light / dark theme"],
  ["divers/application-installable", "Installable application"],
];

const specIds = readdirSync(ROOT, { recursive: true })
  .filter(p => p.endsWith("/spec.md") || p === "spec.md")
  .map(p => p.slice(0, -"/spec.md".length));
const listed = new Set(SECTIONS.map(([path]) => path));
const sections = [...SECTIONS, ...specIds.filter(id => !listed.has(id)).sort().map(id => [id, id])];

/* Spec body without its title and scenarios (a scenario runs until the next heading of level 1 to 4) */
function specBody(id){
  let inScenario = false;
  return readFileSync(`${ROOT}/${id}/spec.md`, "utf8").split("\n").slice(1).filter(line => {
    if (/^#{1,4} /.test(line)) inScenario = line.startsWith("#### Scenario:");
    return !inScenario;
  }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

const out = [
  "# Specifications — Emport carburant",
  "",
  "What [the application](../) does, according to the specs in the repository.",
  "",
];

const counters = [];
for (const [path, title] of sections) {
  // Unlisted specs are numbered at the top level, whatever their folder
  const depth = listed.has(path) ? path.split("/").length : 1;
  counters.length = depth;
  counters[depth - 1] = (counters[depth - 1] || 0) + 1;
  const level = depth + 1;
  // "2. Trajet" at the top level, "2.1 Saisie des étapes" below
  out.push(`${"#".repeat(level)} ${counters.join(".")}${depth === 1 ? "." : ""} ${title}`, "");
  if (!existsSync(`${ROOT}/${path}/spec.md`)) continue;
  // Shift spec headings so they nest under the section heading
  out.push(specBody(path).replace(/^(#+) /gm, (_, h) => "#".repeat(Math.min(h.length + level - 1, 6)) + " "), "");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/index.html`, `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Specifications — Emport carburant</title>
<style>
  :root { color-scheme: light dark; }
  body { max-width: 46rem; margin: 2rem auto; padding: 0 1rem; font: 1rem/1.6 system-ui, sans-serif; }
  h2 { margin-top: 3rem; border-bottom: 1px solid; }
</style>
${marked.parse(out.join("\n"))}</html>
`);
console.log(`${OUT}/index.html : ${specIds.length} specs`);
