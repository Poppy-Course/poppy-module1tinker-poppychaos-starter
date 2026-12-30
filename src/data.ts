// A small slice of Poppy's real data. This file is correct: the bugs are in seedTray.ts and bed.ts.
export interface Crop {
  id: string;
  name: string;
  daysToHarvest: { min: number; max: number | null; countsFrom: 'seed' | 'transplant' };
  squaresNeeded: number;
}
export interface Pairing { a: string; b: string; tier: 'green' | 'yellow' | 'red'; reason: string }
export interface Square { row: number; col: number; cropId: string | null }
export interface Bed { rows: number; cols: number; squares: Square[] }

export const CROPS: Crop[] = [
  { id: 'tomato', name: 'Tomato', daysToHarvest: { min: 50, max: 90, countsFrom: 'transplant' }, squaresNeeded: 1 },
  { id: 'basil', name: 'Basil', daysToHarvest: { min: 70, max: 70, countsFrom: 'seed' }, squaresNeeded: 1 },
  { id: 'radish', name: 'Radish', daysToHarvest: { min: 25, max: 40, countsFrom: 'seed' }, squaresNeeded: 1 },
  { id: 'spinach', name: 'Spinach', daysToHarvest: { min: 40, max: 50, countsFrom: 'seed' }, squaresNeeded: 1 },
  { id: 'carrot', name: 'Carrot', daysToHarvest: { min: 54, max: 80, countsFrom: 'seed' }, squaresNeeded: 1 },
  { id: 'kale', name: 'Kale', daysToHarvest: { min: 65, max: 75, countsFrom: 'seed' }, squaresNeeded: 1 },
  { id: 'pumpkin', name: 'Pumpkin', daysToHarvest: { min: 100, max: 120, countsFrom: 'seed' }, squaresNeeded: 2 },
  { id: 'cilantro', name: 'Cilantro / coriander', daysToHarvest: { min: 60, max: null, countsFrom: 'seed' }, squaresNeeded: 1 },
  { id: 'onion', name: 'Onion', daysToHarvest: { min: 90, max: 120, countsFrom: 'seed' }, squaresNeeded: 1 },
  { id: 'pole-bean', name: 'Pole bean', daysToHarvest: { min: 60, max: 70, countsFrom: 'seed' }, squaresNeeded: 1 },
  { id: 'marigold', name: 'Marigold', daysToHarvest: { min: 50, max: 60, countsFrom: 'seed' }, squaresNeeded: 1 },
];

export const PAIRINGS: Pairing[] = [
  { a: 'basil', b: 'tomato', tier: 'green', reason: 'Studies found basil near tomatoes meant fewer thrips.' },
  { a: 'marigold', b: 'tomato', tier: 'green', reason: 'Studies found marigolds near tomatoes meant fewer thrips.' },
  { a: 'marigold', b: 'pumpkin', tier: 'green', reason: 'Marigolds beside squash meant less squash bug damage.' },
  { a: 'onion', b: 'pole-bean', tier: 'red', reason: 'Onion-family plants can stunt beans, so keep them apart.' },
  { a: 'carrot', b: 'tomato', tier: 'yellow', reason: 'Some gardeners say these two help each other. It has not been proven.' },
];

export const emptyBed = (rows = 4, cols = 4): Bed => ({
  rows, cols,
  squares: Array.from({ length: rows * cols }, (_, i) => ({ row: Math.floor(i / cols), col: i % cols, cropId: null })),
});
