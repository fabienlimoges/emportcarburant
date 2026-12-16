import { test } from "node:test";
import assert from "node:assert/strict";
import { boundsAround, directDistanceNm } from "../src/geo.js";

test("one degree of latitude is 60 NM, same point is 0", () => {
  assert.equal(directDistanceNm(45, 2, 46, 2), 60);
  assert.equal(directDistanceNm(48.75, 2.1, 48.75, 2.1), 0);
});

test("LFPG to LFPO is about 19 NM (~35 km)", () => {
  // OurAirports coordinates of Charles de Gaulle and Orly
  assert.equal(directDistanceNm(49.012798, 2.55, 48.7233333, 2.3794444), 19);
});

test("100 km around Montpellier spans about 0.9 deg of latitude, more in longitude", () => {
  const [[w, s], [e, n]] = boundsAround(43.611, 3.877, 100);
  assert.ok(Math.abs((n - s) / 2 - 0.898) < 0.001);
  // cos(43.6 deg) ~ 0.724, so the half-width in longitude is ~1.24 deg
  assert.ok(Math.abs((e - w) / 2 - 1.241) < 0.002);
  assert.ok(Math.abs((w + e) / 2 - 3.877) < 1e-9 && Math.abs((s + n) / 2 - 43.611) < 1e-9);
});
