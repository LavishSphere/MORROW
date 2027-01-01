import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createProjector } from "../src/showcase/geo.ts";

test("the glass city pins the seeded Wellesley barrier on the judge scene", async () => {
  const dataset = JSON.parse(await readFile("data/wellesley/demo-dataset.json", "utf8")) as {
    barriers: { id: string; coordinates: [number, number]; locationLabel: string }[];
    honesty: { barriers: string };
  };
  const bbox = JSON.parse(await readFile("data/wellesley/bbox.json", "utf8")) as {
    west: number;
    south: number;
    east: number;
    north: number;
    center: [number, number];
  };
  const city = await readFile("src/showcase/scene/City.tsx", "utf8");
  const pin = await readFile("src/showcase/scene/DatasetBarrierPin.tsx", "utf8");
  const marker = await readFile("src/showcase/datasetBarrier.ts", "utf8");
  const slot = await readFile("src/components/CanvasSlot.tsx", "utf8");

  assert.equal(dataset.barriers[0]?.id, "wellesley-barrier-campus-path-01");
  assert.match(dataset.honesty.barriers, /illustrative/i);
  assert.match(city, /!geoJson \? <DatasetBarrierPin project=\{cityModel\.project\} \/> : null/);
  assert.match(pin, /Illustrative barrier/);
  assert.match(pin, /Not a field survey\. Not an AI detection\./);
  assert.match(pin, /projectDatasetBarrier/);
  assert.match(marker, /demo-dataset\.json/);
  assert.match(marker, /seeded\.coordinates/);
  assert.equal(pin.includes("AI-detected"), false);
  assert.equal(pin.includes("Problems detected by AI"), false);
  assert.match(slot, /geoJson \? \[\] : PLACEHOLDER_BARRIERS/);
  assert.equal(slot.includes("barriers={[]}"), false);

  const projector = createProjector(bbox, 0.14);
  const [lon, lat] = dataset.barriers[0].coordinates;
  const [x, z] = projector.project(lon, lat);
  const [originX, originZ] = projector.project(bbox.center[0], bbox.center[1]);
  assert.ok(Math.abs(originX) < 1e-9);
  assert.ok(Math.abs(originZ) < 1e-9);
  assert.ok(Math.hypot(x, z) > 1, "the barrier is not painted on the map center");
});
