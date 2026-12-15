import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
// MapLibre v6 looks for its worker next to its own module, which Vite moves: point to it explicitly
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";

maplibregl.setWorkerUrl(workerUrl);

const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
const FONT = ["Noto Sans Bold"];
const EMPTY = { type: "FeatureCollection", features: [] };

/* Route map: points = [{code, lon, lat}], lines = [{label, kind: "leg"|"div", from:[lon,lat], to:[lon,lat]}] */
export function createRouteMap(container) {
  const map = new maplibregl.Map({
    container, style: STYLE_URL, center: [2.4, 46.6], zoom: 4.6,
    attributionControl: { compact: false, customAttribution: "© OpenStreetMap" },
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }));
  let loaded = false, pending = null, lastFit = "";

  map.on("load", () => {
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
    if (pending) update(pending);
  });

  function update(route) {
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
    if (key === lastFit || !route.points.length) { lastFit = key; return; }
    lastFit = key;
    const bounds = new maplibregl.LngLatBounds();
    route.points.forEach(p => bounds.extend([p.lon, p.lat]));
    map.fitBounds(bounds, { padding: 50, maxZoom: 10, duration: 600 });
  }

  return { update };
}
