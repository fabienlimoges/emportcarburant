const EARTH_RADIUS_NM = 3440.065;
const rad = d => d * Math.PI / 180;

/* Great-circle (haversine) distance in nautical miles, rounded to the mile. */
export function directDistanceNm(lat1, lon1, lat2, lon2) {
  const h = Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return Math.round(2 * EARTH_RADIUS_NM * Math.asin(Math.sqrt(h)));
}
