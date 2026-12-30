// The seed tray: finding and sorting seeds.
import type { Crop } from './data';

/** Seeds whose name matches what the gardener typed. */
export function searchSeeds(crops: Crop[], query: string): Crop[] {
  const q = query.trim();
  if (!q) return crops;
  return crops.filter((c) => c.name.includes(q));
}

/** Seeds from quickest to slowest harvest, by the earliest day you could pick. */
export function sortByHarvest(crops: Crop[]): Crop[] {
  return [...crops].sort((a, b) => String(a.daysToHarvest.min).localeCompare(String(b.daysToHarvest.min)));
}

/** "25 to 40 days", "70 days", or "60+ days" when there is no upper number. */
export function harvestLabel(crop: Crop): string {
  const { min, max } = crop.daysToHarvest;
  if (max === null) return `${min}+ days`;
  if (min === max) return `${min} days`;
  return `${min} to ${max} days`;
}
