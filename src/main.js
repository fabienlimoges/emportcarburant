import { loadAerodromes } from "./airports.js";
import { boundsAround, directDistanceNm } from "./geo.js";
import { createRouteMap } from "./map.js";

const $ = id => document.getElementById(id);

/* Aerodrome base: undefined while loading, null when unavailable, else { "LFXX": [lat, lon, name] } */
let aerodromes;
const knownAd = code => (aerodromes && aerodromes[code]) || null;

/* Flags a complete (4-char) code missing from the base; nothing is flagged without a base */
function checkIcao(input){
  const bad = !!aerodromes && input.value.length === 4 && !aerodromes[input.value];
  input.classList.toggle("invalid", bad);
  // Known codes show the aerodrome name as a tooltip
  input.title = bad ? "Aérodrome inconnu" : knownAd(input.value)?.[2] || "";
}

/* =====================================================================
   ⚙️  CLUB HOME AIRFIELD — EDIT HERE
   Always shown on the map; the map opens (and resets) centered on it.
   code, latitude and longitude (decimal degrees), visible radius (km).
   ===================================================================== */
const HOME = {code:"LFNG", lat:43.610298, lon:4.07028, radiusKm:50};   // Montpellier - Candillargues
/* ===================================================================== */

/* Route map; the fuel calculation must keep working if it cannot be created (no WebGL...) */
let routeMap = null;
try {
  routeMap = createRouteMap($("map"), {
    home: {...HOME, bounds: boundsAround(HOME.lat, HOME.lon, HOME.radiusKm)}, onAerodromeClick });
} catch (e) { console.warn("Map unavailable:", e); }

/* True while a map click is being applied: the map then keeps its current view */
let fromMap = false;

/* A map click on an aerodrome already entered clears every field holding it (back to "LF").
   Otherwise it fills the first aerodrome field without a known code (page order: De 1, Vers 1, ...,
   Vers 3, diversion), then fires the events a keyboard entry would, so chaining and checks apply. */
function onAerodromeClick(code){
  // Without the base, the club airfield is the only clickable point: map entry stays off
  if (!aerodromes) return;
  const fields = [...document.querySelectorAll(".leg-de,.leg-to,#divTo")];
  const holding = fields.filter(i => i.value === code);
  const input = holding.length ? null : fields.find(i => !knownAd(i.value));
  if (!holding.length && !input) return;
  fromMap = true;
  try {
    if (holding.length) {
      // Nothing to chain: every field holding the code is cleared at once
      holding.forEach(i => i.value = "LF");
      compute();
    } else {
      input.value = code;
      input.dispatchEvent(new Event("input", {bubbles:true}));
      input.dispatchEvent(new Event("change", {bubbles:true}));
    }
  } finally { fromMap = false; }
}

/* Sends the known aerodromes, the legs and the diversion to the map */
function updateMap(){
  if (!routeMap) return;
  const point = code => { const a = knownAd(code); return a && {code, lat:a[0], lon:a[1]}; };
  const points = new Map(), lines = [];
  const add = (from, to, kind, label) => {
    const a = point(from), b = point(to);
    [a, b].forEach(p => p && points.set(p.code, p));
    if (a && b) lines.push({kind, label, from:[a.lon, a.lat], to:[b.lon, b.lat]});
  };
  document.querySelectorAll(".leg").forEach(card => add(card.querySelector(".leg-de").value,
    card.querySelector(".leg-to").value, "leg", String(+card.dataset.leg + 1)));
  add(document.querySelector('.leg[data-leg="2"] .leg-to').value, $("divTo").value, "div", "");
  routeMap.update({points:[...points.values()], lines}, {fit: !fromMap});
}

/* Distance field: "auto" follows the direct distance, "manual" (pilot typed) is never overwritten */
function syncDistance(input, fromCode, toCode){
  const a = knownAd(fromCode), b = knownAd(toCode);
  const direct = a && b ? directDistanceNm(a[0], a[1], b[0], b[1]) : null;
  const manual = input.dataset.mode === "manual";
  if (!manual) input.value = direct ?? "";
  input.parentElement.querySelector(".direct").textContent = direct != null ? "direct : " + direct + " NM" : "";
  input.parentElement.querySelector(".back-auto").hidden = !(manual && direct != null);
}

/* forfaits fixes (min / étape) */
const TAXI_MIN = 5;
const INTEG_MIN = 10;
/* vitesse sol minimale acceptée (kt) */
const GS_MIN = 60;

/* marque un champ vitesse sol invalide sous GS_MIN (champ vide non flaggé) */
function checkGs(input){
  const bad = input.value !== "" && (parseFloat(input.value) || 0) < GS_MIN;
  input.classList.toggle("invalid", bad);
  input.title = bad ? "Vitesse sol invalide : minimum " + GS_MIN + " kt" : "";
  return !bad;
}

/* Dialogue intégré (confirm() natif peut être bloqué selon le navigateur) */
function askConfirm(message, okLabel, infoOnly){
  return new Promise(resolve => {
    const ov = document.createElement("div");
    ov.className = "overlay";
    ov.innerHTML = `<div class="dialog"><p></p><div class="actions">` +
      (infoOnly ? "" : `<button class="c-cancel">Annuler</button>`) +
      `<button class="primary c-ok"></button></div></div>`;
    ov.querySelector("p").textContent = message;
    ov.querySelector(".c-ok").textContent = okLabel || "Confirmer";
    ov.querySelector(".c-ok").onclick = () => { ov.remove(); resolve(true); };
    const cancel = ov.querySelector(".c-cancel");
    if (cancel) cancel.onclick = () => { ov.remove(); resolve(false); };
    ov.onclick = e => { if (e.target === ov && !infoOnly) { ov.remove(); resolve(false); } };
    document.body.appendChild(ov);
  });
}

/* =====================================================================
   ⚙️  FLOTTE DU CLUB — À MODIFIER ICI
   Un avion par ligne : immatriculation, consommation horaire (L/h),
   carburant inutilisable (L) et capacité totale des réservoirs (L),
   valeurs issues du MANUEL DE VOL de chacun.
   ===================================================================== */
const FLEET = [
  {immat:"F-GGXD", conso:25, inut:10, capa:110},
  {immat:"F-HAAC", conso:25, inut:1, capa:110},
  {immat:"F-HFNG", conso:23, inut:6, capa:146},
  {immat:"F-BUPS", conso:32, inut:10, capa:160},
  {immat:"F-BXEQ", conso:30, inut:10, capa:110},
];
/* ===================================================================== */

const fleet = FLEET;
function plane(){ return fleet.find(p => p.immat === $("plane").value) || fleet[0]; }

/* ---------------- helpers ---------------- */
const num = id => parseFloat($(id).value) || 0;
const L = v => v.toFixed(1).replace(".", ",") + " L";
const minTxt = m => Math.round(m) + " min";
function hmm(h){
  if (!isFinite(h) || h < 0) return "0 h 00";
  const m = Math.round(h * 60);
  return Math.floor(m/60) + " h " + String(m%60).padStart(2,"0");
}
function segColor(name){
  return getComputedStyle(document.documentElement).getPropertyValue("--seg-" + name).trim();
}
function drawBar(barEl, legendEl, segs){
  const total = segs.reduce((s,x) => s + x.min, 0);
  barEl.innerHTML = ""; legendEl.innerHTML = "";
  segs.forEach(s => {
    if (s.min <= 0) return;
    const d = document.createElement("div");
    d.className = "seg";
    d.style.flex = String(s.min);
    d.style.background = segColor(s.key);
    if (total > 0 && s.min/total > 0.05) d.textContent = Math.round(s.min) + "′";
    d.title = s.label + " : " + minTxt(s.min) + (s.fuel != null ? " · " + L(s.fuel) : "");
    barEl.appendChild(d);
    const li = document.createElement("span");
    li.innerHTML = `<span class="dot" style="background:${segColor(s.key)}"></span>` +
                   `${s.label} <b class="num">${minTxt(s.min)}</b>` +
                   (s.fuel != null ? ` · <span class="num">${L(s.fuel)}</span>` : "");
    legendEl.appendChild(li);
  });
}

/* ---------------- calcul ---------------- */
function compute(){
  const p = plane();
  if (!p) return;
  $("conso").textContent = p.conso;
  $("inut").textContent = p.inut;
  $("capa").textContent = p.capa;
  const conso = p.conso;
  const taxi = TAXI_MIN, integ = INTEG_MIN;
  const fuelOf = min => min/60*conso;
  // An ICAO code has exactly 4 chars; anything else is incomplete or a typo
  const icao = (v, empty = "?") => v.length === 4 ? v : empty;

  const legTotals = [];
  document.querySelectorAll(".leg").forEach(card => {
    const i = +card.dataset.leg;
    const de = icao(card.querySelector(".leg-de").value);
    const to = icao(card.querySelector(".leg-to").value);
    syncDistance(card.querySelector(".leg-dist"), de, to);
    const dist = parseFloat(card.querySelector(".leg-dist").value) || 0;
    const gs = parseFloat(card.querySelector(".leg-gs").value) || 0;
    checkGs(card.querySelector(".leg-gs"));
    const aleasPct = (parseFloat(card.querySelector(".leg-aleas").value) || 0)/100;

    const tVol = gs > 0 ? dist/gs*60 : 0;
    const tTot = taxi + tVol + integ;
    const fBase = fuelOf(tTot);
    const fAleas = fBase * aleasPct;
    const fTot = fBase + fAleas;
    legTotals[i] = fTot;

    card.querySelector(".route").textContent = de + " → " + to;
    card.querySelector(".leg-head .tot").textContent = minTxt(tTot) + " · " + L(fTot);
    drawBar(card.querySelector(".bar"), card.querySelector(".legend"), [
      {key:"taxi",  label:"Roulage",     min:taxi,  fuel:fuelOf(taxi)},
      {key:"vol",   label:"Vol",         min:tVol,  fuel:fuelOf(tVol)},
      {key:"integ", label:"Intégration", min:integ, fuel:fuelOf(integ)},
    ]);
    card.querySelector(".fuel-line").innerHTML =
      `Conso <span class="num">${L(fBase)}</span> + aléas ${(aleasPct*100).toFixed(0)} % ` +
      `<span class="num">(${L(fAleas)})</span> = <b class="num">${L(fTot)}</b>`;
  });

  /* suppléments étape 3 */
  checkGs($("divGs"));
  document.querySelectorAll(".leg-de,.leg-to,#divTo").forEach(checkIcao);
  // Diversion starts from the leg 3 destination
  syncDistance($("divDist"), document.querySelector('.leg[data-leg="2"] .leg-to').value, $("divTo").value);
  updateMap();
  const divGs = num("divGs");
  const divMin = divGs > 0 ? num("divDist")/divGs*60 : 0;
  const divFuel = fuelOf(divMin);
  const resMin = parseFloat($("daynight").value);
  const resFuel = fuelOf(resMin);
  const margeMin = num("marge");
  const margeFuel = fuelOf(margeMin);
  const inut = p.inut;

  drawBar($("suppBar"), $("suppLegend"), [
    {key:"div",   label:"Diversion " + icao($("divTo").value), min:divMin,   fuel:divFuel},
    {key:"res",   label:"Réserve finale",                          min:resMin,   fuel:resFuel},
    {key:"marge", label:"Marge CDB",                               min:margeMin, fuel:margeFuel},
  ]);
  $("suppTot").textContent = minTxt(divMin + resMin + margeMin) + " · " +
                             L(divFuel + resFuel + margeFuel);
  $("inutLine").innerHTML =
    `Carburant inutilisable du réservoir (manuel de vol, ${p.immat}) : <b class="num">${L(inut)}</b>`;
  $("suppFuel").innerHTML =
    `Total suppléments étape 3 : <span class="num">${L(divFuel + resFuel + margeFuel)}</span>` +
    ` + inutilisable <span class="num">${L(inut)}</span> = ` +
    `<b class="num">${L(divFuel + resFuel + margeFuel + inut)}</b>`;

  /* bilan */
  const sumLegs = legTotals.reduce((s,x) => s + (x || 0), 0);
  const total = sumLegs + divFuel + resFuel + margeFuel + inut;
  const totalUp = Math.ceil(total);

  legTotals.forEach((f,i) => { $("bkLeg" + i).textContent = L(f); });
  $("bkDivName").textContent = icao($("divTo").value, "–");
  $("bkDiv").textContent = L(divFuel);
  $("bkResMin").textContent = resMin + " min";
  $("bkRes").textContent = L(resFuel);
  $("bkMargeMin").textContent = margeMin + " min";
  $("bkMarge").textContent = L(margeFuel);
  $("bkInut").textContent = L(inut);
  $("totalReq").textContent = totalUp + " L";

  /* indicateurs */
  const fob = num("fob");
  const usable = Math.max(fob - inut, 0);
  $("usable").textContent = L(usable);
  $("endurance").textContent = conso > 0 ? hmm(usable/conso) : "–";
  $("maxFlight").textContent = conso > 0 ? hmm(Math.max(usable - resFuel, 0)/conso) : "–";
  $("minLeg3").textContent = L((legTotals[2] || 0) + divFuel + resFuel + margeFuel + inut);

  const v = $("verdict");
  if (fob > p.capa) {
    v.className = "verdict bad";
    v.textContent = "⛔ Quantité saisie (" + fob.toFixed(0) + " L) supérieure à la capacité des " +
                    "réservoirs du " + p.immat + " (" + p.capa + " L)";
  } else if (total > p.capa) {
    v.className = "verdict bad";
    v.textContent = "⛔ Emport requis (" + totalUp + " L) supérieur à la capacité des réservoirs (" +
                    p.capa + " L) — vol impossible en l'état, réduire les étapes ou prévoir une escale";
  } else if (fob >= total) {
    v.className = "verdict ok";
    v.textContent = "✅ OK — emport suffisant (" + fob.toFixed(0) + " L à bord ≥ " + totalUp + " L requis)";
  } else {
    v.className = "verdict bad";
    v.textContent = "⛔ INSUFFISANT — compléter l'avitaillement (manque " +
                    Math.ceil(total - fob) + " L)";
  }
}

/* ---------------- événements ---------------- */
// Aerodrome codes are always uppercase; registered before compute so it sees the fixed value
document.addEventListener("input", e => {
  if (e.target.classList.contains("txt")) e.target.value = e.target.value.toUpperCase();
  if (e.target.matches(".leg-dist,#divDist")) e.target.dataset.mode = "manual";
});
document.addEventListener("input", compute);
// Chained legs on commit (blur after edit, or Enter): arrival -> next departure, leg 1 departure -> leg 3
// arrival (round trip). Script-set values fire no event, so nothing cascades.
document.addEventListener("change", e => {
  const card = e.target.closest(".leg");
  if (!card) return;
  const i = +card.dataset.leg;
  const leg = n => document.querySelector(`.leg[data-leg="${n}"]`);
  let target = null;
  if (e.target.matches(".leg-to") && i < 2) target = leg(i + 1).querySelector(".leg-de");
  else if (e.target.matches(".leg-de") && i === 0) target = leg(2).querySelector(".leg-to");
  if (!target) return;
  target.value = e.target.value;
  compute();
});
document.addEventListener("click", e => {
  if (!e.target.classList.contains("back-auto")) return;
  delete e.target.parentElement.querySelector("input").dataset.mode;
  compute();
});
$("plane").addEventListener("change", compute);
$("resetBtn").addEventListener("click", async () => {
  if (!await askConfirm("Réinitialiser le vol ?\nToutes les étapes et le plan de diversion seront " +
                        "effacés (la flotte est conservée).", "Réinitialiser")) return;
  document.querySelectorAll(".leg-de,.leg-to").forEach(i => i.value = "LF");
  document.querySelectorAll(".leg-dist,.leg-gs").forEach(i => i.value = "");
  document.querySelectorAll(".leg-aleas").forEach(i => i.value = "10");
  $("divTo").value = "LF"; $("divDist").value = ""; $("divGs").value = "";
  document.querySelectorAll(".leg-dist,#divDist").forEach(i => delete i.dataset.mode);
  compute();
  routeMap?.home();
});

$("plane").innerHTML = fleet.map(p => `<option>${p.immat}</option>`).join("");
compute();

$("adStatus").textContent = "Chargement de la base d'aérodromes…";
loadAerodromes().then(ads => {
  aerodromes = ads;
  if (ads) routeMap?.setAerodromes(ads);
  $("adStatus").textContent = ads ? "" : "Base d'aérodromes indisponible : distances indicatives " +
    "et vérification des codes désactivées, saisir les distances à la main.";
  compute();
});

// Theme: light by default, dark only if the user chose it (persisted in localStorage)
function applyTheme(dark) {
  if (dark) document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  $("themeBtn").textContent = dark ? "☀️ Clair" : "🌙 Sombre";
}
applyTheme(localStorage.getItem("theme") === "dark");
$("themeBtn").addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  localStorage.setItem("theme", dark ? "dark" : "light");
  applyTheme(dark);
});
