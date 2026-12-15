// French aerodromes with an ICAO code, from the OurAirports public-domain dataset.
export const AIRPORTS_URL = "https://davidmegginson.github.io/ourairports-data/airports.csv";
const CACHE_KEY = "aerodromes-v1";
const MAX_AGE_MS = 24 * 3600 * 1000;

/* Splits CSV text into rows of fields; handles quoted fields with commas, "" escapes and newlines. */
export function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}

/* Keeps French aerodromes that have an ICAO code: { "LFXX": [lat, lon, "Name"] }.
   OurAirports fills icao_code for few small fields; gps_code always holds the ICAO code when one exists. */
export function frenchIcaoAerodromes(csvText) {
  const [header, ...rows] = parseCsv(csvText);
  const col = name => header.indexOf(name);
  const iCountry = col("iso_country"), iGps = col("gps_code"), iIcao = col("icao_code");
  const iName = col("name"), iLat = col("latitude_deg"), iLon = col("longitude_deg");
  const result = {};
  for (const r of rows) {
    const icao = [r[iGps], r[iIcao]].map(c => (c || "").trim().toUpperCase()).find(c => /^[A-Z]{4}$/.test(c));
    if (r[iCountry] !== "FR" || !icao) continue;
    result[icao] = [parseFloat(r[iLat]), parseFloat(r[iLon]), r[iName]];
  }
  return result;
}

/* Returns the aerodrome map, or null when neither the source nor a cached copy is available. */
export async function loadAerodromes({ fetchFn = fetch, storage = localStorage, now = Date.now() } = {}) {
  let cached = null;
  try { cached = JSON.parse(storage.getItem(CACHE_KEY)); } catch { /* corrupt cache: ignore it */ }
  if (cached && now - cached.date < MAX_AGE_MS) return cached.aerodromes;
  try {
    const res = await fetchFn(AIRPORTS_URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const aerodromes = frenchIcaoAerodromes(await res.text());
    if (!Object.keys(aerodromes).length) throw new Error("no aerodrome in source");
    try { storage.setItem(CACHE_KEY, JSON.stringify({ date: now, aerodromes })); } catch { /* quota */ }
    return aerodromes;
  } catch (e) {
    console.warn("Aerodrome download failed, falling back to cache:", e);
    return cached ? cached.aerodromes : null;
  }
}
