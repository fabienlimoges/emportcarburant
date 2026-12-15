import { test } from "node:test";
import assert from "node:assert/strict";
import { frenchIcaoAerodromes, loadAerodromes } from "../src/airports.js";

const CSV = [
  "id,ident,type,name,latitude_deg,longitude_deg,iso_country,icao_code,gps_code",
  '1,LFPG,large_airport,"Paris, Charles de Gaulle",49.0128,2.55,FR,LFPG,LFPG',
  // Small fields: ICAO code only in gps_code
  '2,LFFK,small_airport,"Fontenay ""Le Comte""",46.44,-0.79,FR,,LFFK',
  "3,FR-0935,small_airport,Champ sans code,47.1,1.2,FR,,",
  "4,LF51,small_airport,Code local seulement,47.2,1.3,FR,,LF51",
  "5,EGLL,large_airport,London Heathrow,51.47,-0.46,GB,EGLL,EGLL",
].join("\r\n");

test("keeps French ICAO aerodromes, handles quoted commas and escaped quotes", () => {
  assert.deepEqual(frenchIcaoAerodromes(CSV), {
    LFPG: [49.0128, 2.55, "Paris, Charles de Gaulle"],
    LFFK: [46.44, -0.79, 'Fontenay "Le Comte"'],
  });
});

function memoryStorage() {
  const m = new Map();
  return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
}
const ok = () => Promise.resolve({ ok: true, text: () => Promise.resolve(CSV) });
const down = () => Promise.reject(new Error("offline"));
const DAY = 24 * 3600 * 1000;

test("downloads once, then serves the cache for a day, then refreshes", async () => {
  const storage = memoryStorage();
  let calls = 0;
  const fetchFn = () => { calls++; return ok(); };
  assert.ok((await loadAerodromes({ fetchFn, storage, now: 0 })).LFPG);
  await loadAerodromes({ fetchFn, storage, now: DAY - 1 });
  assert.equal(calls, 1);
  await loadAerodromes({ fetchFn, storage, now: DAY + 1 });
  assert.equal(calls, 2);
});

test("falls back to an expired cache when the download fails, null without cache", async () => {
  const storage = memoryStorage();
  await loadAerodromes({ fetchFn: ok, storage, now: 0 });
  assert.ok((await loadAerodromes({ fetchFn: down, storage, now: 3 * DAY })).LFFK);
  assert.equal(await loadAerodromes({ fetchFn: down, storage: memoryStorage(), now: 0 }), null);
});
