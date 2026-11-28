import demoDataset from "../../data/wellesley/demo-dataset.json";

function lonLat(value: readonly number[]): readonly [number, number] {
  const lon = value[0];
  const lat = value[1];
  if (lon === undefined || lat === undefined) {
    throw new Error("dataset barrier is missing coordinates");
  }
  return [lon, lat];
}

const seeded = demoDataset.barriers[0];

/** The seeded Wellesley barrier. Illustrative, not a field survey or a model finding. */
export const DATASET_BARRIER = {
  id: seeded.id,
  coordinates: lonLat(seeded.coordinates),
  locationLabel: seeded.locationLabel,
  description: seeded.description,
};

/** Scene position of the seeded barrier, using the city's own projector. */
export function projectDatasetBarrier(
  project: (lon: number, lat: number) => readonly [number, number],
): readonly [number, number] {
  const [lon, lat] = DATASET_BARRIER.coordinates;
  return project(lon, lat);
}
