// Regenerates public/world.geojson from the world-atlas Natural Earth
// countries dataset (110m). Run: node scripts/build-world-geojson.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";

const topo = JSON.parse(
  readFileSync(new URL("../node_modules/world-atlas/countries-110m.json", import.meta.url), "utf8")
);
const geo = feature(topo, topo.objects.countries);
// Drop Antarctica (not part of the footprint presentation) and keep only geometry.
const filtered = {
  type: "FeatureCollection",
  features: geo.features
    .filter((f) => f.id !== "010")
    .map((f) => ({ type: "Feature", geometry: f.geometry, properties: {} })),
};
writeFileSync(new URL("../public/world.geojson", import.meta.url), JSON.stringify(filtered));
console.log("world.geojson written:", filtered.features.length, "countries");
