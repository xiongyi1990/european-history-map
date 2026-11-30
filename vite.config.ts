/// <reference types="vitest" />
import react from "@vitejs/plugin-react";
import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

// frankish-successor-geometry.json (~3.4 MB) stays the single source of truth,
// but the app loads it one year at a time: each year becomes its own small chunk.
const SUCCESSOR_SOURCE = fileURLToPath(new URL("./src/europe/frankish-successor-geometry.json", import.meta.url));
const LOADERS_ID = "virtual:successor-geometry";
const YEAR_PREFIX = "virtual:successor-geometry/";

function successorGeometryByYear(): Plugin {
  type Feature = { properties: { year: number } };
  let cache: { mtime: number; byYear: Map<number, Feature[]> } | undefined;
  // Parse the 3.4 MB source once per change, not once per year module.
  const byYear = () => {
    const mtime = statSync(SUCCESSOR_SOURCE).mtimeMs;
    if (cache?.mtime !== mtime) {
      const map = new Map<number, Feature[]>();
      for (const f of (JSON.parse(readFileSync(SUCCESSOR_SOURCE, "utf8")) as { features: Feature[] }).features) {
        const list = map.get(f.properties.year);
        if (list) list.push(f);
        else map.set(f.properties.year, [f]);
      }
      cache = { mtime, byYear: map };
    }
    return cache.byYear;
  };
  return {
    name: "successor-geometry-by-year",
    resolveId(id) {
      if (id === LOADERS_ID || id.startsWith(YEAR_PREFIX)) return "\0" + id;
    },
    load(id) {
      if (!id.startsWith("\0virtual:successor-geometry")) return;
      this.addWatchFile(SUCCESSOR_SOURCE);
      const grouped = byYear();
      if (id === "\0" + LOADERS_ID) {
        const years = [...grouped.keys()].sort((a, b) => a - b);
        return `export default {${years.map((y) => `${y}:()=>import(${JSON.stringify(YEAR_PREFIX + y)}).then(m=>m.default)`).join(",")}};`;
      }
      const year = Number(id.slice(("\0" + YEAR_PREFIX).length));
      return `export default ${JSON.stringify(grouped.get(year) ?? [])};`;
    },
  };
}

export default defineConfig({
  plugins: [react(), successorGeometryByYear()],
  build: {
    rollupOptions: {
      output: {
        // Libraries change rarely; keeping them apart lets returning readers reuse the cached copy after each data update.
        manualChunks(id) {
          if (id.includes("node_modules/maplibre-gl")) return "maplibre";
          if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) return "react";
        },
      },
    },
  },
  test: {
    setupFiles: ["./src/test-setup.ts"],
  },
});
