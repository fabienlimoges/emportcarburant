const EARTH_RADIUS_NM = 3440.065;
const rad = d => d * Math.PI / 180;

/* Great-circle (haversine) distance in nautical miles, rounded to the mile. */
export function directDistanceNm(lat1, lon1, lat2, lon2) {
  const h = Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return Math.round(2 * EARTH_RADIUS_NM * Math.asin(Math.sqrt(h)));
}

const KM_PER_DEG_LAT = 111.32;

/* Box of radiusKm around a point, as [[west, south], [east, north]] (lon/lat order, as the map expects).
   A degree of longitude shrinks with cos(latitude). */
export function boundsAround(lat, lon, radiusKm) {
  const dLat = radiusKm / KM_PER_DEG_LAT;
  const dLon = dLat / Math.cos(rad(lat));
  return [[lon - dLon, lat - dLat], [lon + dLon, lat + dLat]];
}
