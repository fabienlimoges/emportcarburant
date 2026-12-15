// Builds docs/specs.md: every main spec of openspec/specs in one read-only document,
// in the reading order below, with numbered sections and without scenarios.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const ROOT = "openspec/specs";
const OUT = "docs/specs.md";

// Reading order and titles. A path is either a domain folder (heading only) or a spec.
// Specs missing from this list are appended at the end under their id.
const SECTIONS = [
  ["flotte", "Flotte"],
  ["trajet", "Trajet"],
  ["trajet/saisie-etapes", "Saisie des étapes"],
  ["trajet/distance-indicative", "Distance indicative"],
  ["trajet/carte", "Carte du trajet"],
  ["carburant", "Carburant"],
  ["carburant/consommation-etape", "Consommation par étape"],
  ["carburant/supplements-etape-3", "Suppléments de l'étape 3"],
  ["carburant/bilan-emport", "Bilan d'emport"],
  ["indicateurs-pilote", "Indicateurs pilote"],
  ["referentiel-aerodromes", "Référentiel des aérodromes"],
  ["divers", "Divers"],
  ["divers/edition-vol", "Réinitialisation et impression"],
  ["divers/theme", "Thème clair / sombre"],
  ["divers/application-installable", "Application installable"],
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
  "# Spécifications — Emport carburant",
  "",
  "> Document généré par `npm run specs:doc` depuis `openspec/specs/`. Ne pas l'éditer :",
  "> les specs se modifient par un change OpenSpec.",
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

mkdirSync("docs", { recursive: true });
writeFileSync(OUT, out.join("\n"));
console.log(`${OUT} : ${specIds.length} specs`);
