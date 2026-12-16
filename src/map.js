import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
// MapLibre v6 looks for its worker next to its own module, which Vite moves: point to it explicitly
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";

maplibregl.setWorkerUrl(workerUrl);

const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
const FONT = ["Noto Sans Bold"];
const EMPTY = { type: "FeatureCollection", features: [] };

// Half-side, in pixels, of the square searched around a click: keeps small points usable with a finger
const CLICK_TOLERANCE_PX = 10;

/* Route map: points = [{code, lon, lat}], lines = [{label, kind: "leg"|"div", from:[lon,lat], to:[lon,lat]}].
   home = {code, lat, lon, bounds: [[west, south], [east, north]]}: club airfield, always shown, and
   initial view. onAerodromeClick(code) fires on a click on an aerodrome of the base or on home. */
export function createRouteMap(container, { home, onAerodromeClick }) {
  const map = new maplibregl.Map({
    container, style: STYLE_URL, bounds: home.bounds,
    attributionControl: { compact: false, customAttribution: "© OpenStreetMap" },
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }));
  let loaded = false, pending = null, pendingBase = null, lastFit = "";

  map.on("load", () => {
    // Base aerodromes first, so the route layers added next are drawn (and labelled) above them
    map.addSource("aerodromes", { type: "geojson", data: EMPTY });
    // The club airfield has its own layer below, so it is left out of the base layers
    const notHome = ["!=", ["get", "code"], home.code];
    map.addLayer({ id: "base-ad", type: "circle", source: "aerodromes", filter: notHome,
      paint: { "circle-radius": 4, "circle-color": "#6b7a89", "circle-stroke-color": "#ffffff",
        "circle-stroke-width": 1 } });
    // Overlapping codes are hidden by MapLibre (text-allow-overlap defaults to false)
    map.addLayer({ id: "base-ad-labels", type: "symbol", source: "aerodromes", filter: notHome,
      layout: { "text-field": ["get", "code"], "text-font": FONT, "text-size": 11,
        "text-offset": [0, 0.9], "text-anchor": "top" },
      paint: { "text-color": "#4a5866", "text-halo-color": "#ffffff", "text-halo-width": 1.5 } });
    // Club airfield: highlighted and never hidden by label collisions; route layers still cover it
    map.addSource("home", { type: "geojson", data: { type: "Feature", properties: { code: home.code },
      geometry: { type: "Point", coordinates: [home.lon, home.lat] } } });
    map.addLayer({ id: "home-ad", type: "circle", source: "home",
      paint: { "circle-radius": 5.5, "circle-color": "#d4572a", "circle-stroke-color": "#ffffff",
        "circle-stroke-width": 1.5 } });
    map.addLayer({ id: "home-ad-labels", type: "symbol", source: "home",
      layout: { "text-field": ["get", "code"], "text-font": FONT, "text-size": 13,
        "text-offset": [0, 1.2], "text-anchor": "top", "text-allow-overlap": true },
      paint: { "text-color": "#1a2733", "text-halo-color": "#ffffff", "text-halo-width": 2 } });
    map.addSource("route-lines", { type: "geojson", data: EMPTY });
    map.addSource("route-points", { type: "geojson", data: EMPTY });
    map.addSource("leg-midpoints", { type: "geojson", data: EMPTY });
    map.addLayer({ id: "legs", type: "line", source: "route-lines", filter: ["==", "kind", "leg"],
      paint: { "line-color": "#1d5fbf", "line-width": 3.5 } });
    map.addLayer({ id: "div", type: "line", source: "route-lines", filter: ["==", "kind", "div"],
      paint: { "line-color": "#8e6fd8", "line-width": 3, "line-dasharray": [2, 1.5] } });
    // Leg numbers sit on computed midpoints: "line-center" drops labels of lines spanning several tiles
    map.addLayer({ id: "leg-labels", type: "symbol", source: "leg-midpoints",
      layout: { "text-field": ["get", "label"], "text-font": FONT, "text-size": 15, "text-allow-overlap": true },
      paint: { "text-color": "#ffffff", "text-halo-color": "#1d5fbf", "text-halo-width": 4 } });
    map.addLayer({ id: "ad", type: "circle", source: "route-points",
      paint: { "circle-radius": 6, "circle-color": "#ffffff", "circle-stroke-color": "#1a2733",
        "circle-stroke-width": 2 } });
    map.addLayer({ id: "ad-labels", type: "symbol", source: "route-points",
      layout: { "text-field": ["get", "code"], "text-font": FONT, "text-size": 13,
        "text-offset": [0, 1.2], "text-anchor": "top", "text-allow-overlap": true },
      paint: { "text-color": "#1a2733", "text-halo-color": "#ffffff", "text-halo-width": 2 } });
    loaded = true;
    if (pendingBase) setAerodromes(pendingBase);
    if (pending) update(pending);
  });

  const AD_LAYERS = ["base-ad", "home-ad"];

  // The nearest aerodrome within the tolerance square, measured on screen
  map.on("click", e => {
    if (!loaded) return;
    const { x, y } = e.point, t = CLICK_TOLERANCE_PX;
    const dist2 = f => { const p = map.project(f.geometry.coordinates); return (p.x - x) ** 2 + (p.y - y) ** 2; };
    const nearest = map.queryRenderedFeatures([[x - t, y - t], [x + t, y + t]], { layers: AD_LAYERS })
      .reduce((best, f) => !best || dist2(f) < dist2(best) ? f : best, null);
    if (nearest) onAerodromeClick(nearest.properties.code);
  });

  // Pointing finger over an aerodrome; empty string restores MapLibre's own (grab hand) cursor
  map.on("mousemove", e => {
    if (!loaded) return;
    map.getCanvas().style.cursor = map.queryRenderedFeatures(e.point, { layers: AD_LAYERS }).length
      ? "pointer" : "";
  });

  /* aerodromes = { "LFXX": [lat, lon, name] } */
  function setAerodromes(aerodromes) {
    if (!loaded) { pendingBase = aerodromes; return; }
    map.getSource("aerodromes").setData({ type: "FeatureCollection",
      features: Object.entries(aerodromes).map(([code, [lat, lon]]) => ({
        type: "Feature", properties: { code }, geometry: { type: "Point", coordinates: [lon, lat] } })) });
  }

  /* fit = false keeps the current view (route built by clicking on the map) */
  function update(route, { fit = true } = {}) {
    if (!loaded) { pending = route; return; }
    map.getSource("route-lines").setData({ type: "FeatureCollection", features: route.lines.map(l => ({
      type: "Feature", properties: { kind: l.kind, label: l.label },
      geometry: { type: "LineString", coordinates: [l.from, l.to] } })) });
    map.getSource("leg-midpoints").setData({ type: "FeatureCollection", features: route.lines
      .filter(l => l.kind === "leg").map(l => ({ type: "Feature", properties: { label: l.label },
        geometry: { type: "Point", coordinates: [(l.from[0] + l.to[0]) / 2, (l.from[1] + l.to[1]) / 2] } })) });
    map.getSource("route-points").setData({ type: "FeatureCollection", features: route.points.map(p => ({
      type: "Feature", properties: { code: p.code }, geometry: { type: "Point", coordinates: [p.lon, p.lat] } })) });
    // Reframe only when the set of aerodromes changes, so manual pan/zoom is kept otherwise
    const key = route.points.map(p => p.code).sort().join();
    if (!fit || key === lastFit || !route.points.length) { lastFit = key; return; }
    lastFit = key;
    const bounds = new maplibregl.LngLatBounds();
    route.points.forEach(p => bounds.extend([p.lon, p.lat]));
    map.fitBounds(bounds, { padding: 50, maxZoom: 10, duration: 600 });
  }

  function goHome() { map.fitBounds(home.bounds, { duration: 600 }); }

  return { update, setAerodromes, home: goHome };
}
