import { test } from "node:test";
import assert from "node:assert/strict";
import { directDistanceNm } from "../src/geo.js";

test("one degree of latitude is 60 NM, same point is 0", () => {
  assert.equal(directDistanceNm(45, 2, 46, 2), 60);
  assert.equal(directDistanceNm(48.75, 2.1, 48.75, 2.1), 0);
});

test("LFPG to LFPO is about 19 NM (~35 km)", () => {
  // OurAirports coordinates of Charles de Gaulle and Orly
  assert.equal(directDistanceNm(49.012798, 2.55, 48.7233333, 2.3794444), 19);
});
