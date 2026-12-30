// The page. Notice how much thinking happens in here instead of in seedTray.ts or bed.ts.
// That's on purpose: it's your refactor target in the Module 1 project.
import { CROPS, PAIRINGS, emptyBed, type Bed } from './data';
import { getPairing, neighborsOf, place } from './bed';
import { harvestLabel, searchSeeds, sortByHarvest } from './seedTray';

let bed: Bed = emptyBed();
let picked = 'tomato';
let query = '';
let sorted = false;
const $ = (id: string) => document.getElementById(id)!;
const nameOf = (id: string) => CROPS.find((c) => c.id === id)!.name;

function draw() {
  const found = searchSeeds(CROPS, query);
  const list = sorted ? sortByHarvest(found) : found;
  $('tray').innerHTML = list.length
    ? list.map((c) => `<button data-seed="${c.id}" class="${c.id === picked ? 'on' : ''}"><b>${c.name}</b><small>${harvestLabel(c)}</small></button>`).join('')
    : '<p>No seeds match.</p>';

  $('bed').innerHTML = bed.squares
    .map((s) => `<button data-row="${s.row}" data-col="${s.col}">${s.cropId ? nameOf(s.cropId) : ''}</button>`)
    .join('');

  // Summary line: squares used, squares free, quickest harvest in the bed.
  const planted = bed.squares.filter((s) => s.cropId !== null);
  let quickest = '';
  let best = Infinity;
  for (const s of planted) {
    const crop = CROPS.find((c) => c.id === s.cropId)!;
    if (crop.daysToHarvest.min < best) {
      best = crop.daysToHarvest.min;
      quickest = crop.name;
    }
  }
  const total = bed.rows * bed.cols;
  const used = planted.length;
  $('summary').textContent = used === 0 ? 'Nothing planted yet.' : `${used} of ${total - 1} squares used. First harvest: ${quickest}, about ${best} days.`;
}

function explain(row: number, col: number, cropId: string) {
  const notes: string[] = [];
  for (const n of neighborsOf(bed, row, col)) {
    const p = getPairing(PAIRINGS, cropId, n.cropId!);
    if (p) notes.push(`<li class="${p.tier}"><b>${nameOf(cropId)} + ${nameOf(n.cropId!)}</b><br>${p.reason}</li>`);
  }
  $('notes').innerHTML = notes.length ? notes.join('') : '<li>No known pairings with these neighbors.</li>';
}

document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest('button');
  if (!el) return;
  if (el.dataset.seed) picked = el.dataset.seed;
  if (el.dataset.row) {
    const row = Number(el.dataset.row);
    const col = Number(el.dataset.col);
    bed = place(bed, row, col, picked);
    explain(row, col, picked);
  }
  if (el.id === 'sort') { sorted = !sorted; el.textContent = sorted ? 'Sorted by harvest' : 'Sort by harvest'; }
  if (el.id === 'clear') { bed = emptyBed(); $('notes').innerHTML = ''; }
  draw();
});
$('search').addEventListener('input', (e) => { query = (e.target as HTMLInputElement).value; draw(); });
draw();
