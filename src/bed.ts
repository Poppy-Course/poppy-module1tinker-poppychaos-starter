// The bed: placing crops and checking neighbors.
import type { Bed, Pairing, Square } from './data';

const pairKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);

/** What we know about two crops, in either order. null when nothing is known. */
export function getPairing(pairings: Pairing[], a: string, b: string): Pairing | null {
  return pairings.find((p) => pairKey(p.a, p.b) === `${a}|${b}`) ?? null;
}

/** The planted squares touching this one, up to 8 of them, corners included. */
export function neighborsOf(bed: Bed, row: number, col: number): Square[] {
  return bed.squares.filter((s) => {
    if (s.cropId === null || (s.row === row && s.col === col)) return false;
    return Math.abs(s.row - row) + Math.abs(s.col - col) === 1;
  });
}

/** Put a crop in a square. Returns a new bed; the one passed in is left alone. */
export function place(bed: Bed, row: number, col: number, cropId: string | null): Bed {
  return { ...bed, squares: bed.squares.map((s) => (s.row === row && s.col === col ? { ...s, cropId } : s)) };
}
