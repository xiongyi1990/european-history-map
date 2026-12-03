"""Derive the small reference layers the map downloads from the full Natural Earth files.

The originals in public/europe-reference/ stay untouched as the provenance source (see manifest.json).
The map only needs a few attributes, so each *.slim.geojson keeps just those:

- countries: ADMIN / NAME / NAME_ZH. Every feature is kept in order, because area ids are "modern:<index>";
  countries entirely outside the map's pannable extent get a null geometry.
- populated places: only the cities the map can show (inside model.ts BOUNDS, SCALERANK <= 4), each with its
  original index in `ne_i`, because place ids are "ne:<index>" and appear in shared links.
- rivers: geometry and name, limited to the map's pannable extent.

Coordinates are rounded to 4 decimals (about 10 m), far below the 1:50m source accuracy.

Run: python scripts/slim-europe-reference.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "public" / "europe-reference"
BOUNDS = (-25, 24, 55, 72)  # keep in sync with BOUNDS in src/europe/model.ts
EXTENT = (-90, -30, 110, 85)  # map maxBounds in src/europe/EuropeApp.tsx


def rounded(coords):
    if isinstance(coords, (int, float)):
        return round(coords, 4)
    return [rounded(c) for c in coords]


def points(coords):
    if coords and isinstance(coords[0], (int, float)):
        yield coords
    else:
        for c in coords:
            yield from points(c)


def touches(geometry, box):
    x0, y0, x1, y1 = box
    return any(x0 <= x <= x1 and y0 <= y <= y1 for x, y in points(geometry["coordinates"]))


def feature(f, props):
    g = f["geometry"]
    return {"type": "Feature", "properties": props, "geometry": {"type": g["type"], "coordinates": rounded(g["coordinates"])}}


def write(name, features):
    out = ROOT / f"{name}.slim.geojson"
    out.write_text(json.dumps({"type": "FeatureCollection", "features": features}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    src = (ROOT / f"{name}.geojson").stat().st_size
    print(f"{out.name}: {len(features)} features, {src // 1024} KB -> {out.stat().st_size // 1024} KB")


def load(name):
    return json.loads((ROOT / f"{name}.geojson").read_text(encoding="utf-8"))["features"]


countries = load("ne_50m_admin_0_countries")
# Countries wholly outside the pannable extent are never drawn: keep their slot (and name) with a null geometry.
write("ne_50m_admin_0_countries", [
    feature(f, {k: f["properties"].get(k) for k in ("ADMIN", "NAME", "NAME_ZH")}) if touches(f["geometry"], EXTENT)
    else {"type": "Feature", "properties": {k: f["properties"].get(k) for k in ("ADMIN", "NAME", "NAME_ZH")}, "geometry": None}
    for f in countries
])

places = []
for i, f in enumerate(load("ne_50m_populated_places")):
    p, g = f["properties"], f["geometry"]
    if g["type"] != "Point":
        continue
    x, y = g["coordinates"]
    if not (BOUNDS[0] <= x <= BOUNDS[2] and BOUNDS[1] <= y <= BOUNDS[3]) or float(99 if p.get("SCALERANK") is None else p["SCALERANK"]) > 4:
        continue
    places.append(feature(f, {"ne_i": i, **{k: p.get(k) for k in ("NAME", "NAME_ZH", "NAMEASCII", "ADM0NAME", "SCALERANK")}}))
write("ne_50m_populated_places", places)

write("ne_50m_rivers_lake_centerlines", [
    feature(f, {"name": f["properties"].get("name")}) for f in load("ne_50m_rivers_lake_centerlines") if touches(f["geometry"], EXTENT)
])
