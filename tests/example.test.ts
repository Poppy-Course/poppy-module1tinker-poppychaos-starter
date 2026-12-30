import { describe, expect, it } from 'vitest';
import { CROPS } from '../src/data';
import { harvestLabel } from '../src/seedTray';

// One working example so you can see the shape. Your regression tests go in new files beside this one.
describe('harvestLabel', () => {
  it('shows a plus sign when there is no upper number', () => {
    const cilantro = CROPS.find((c) => c.id === 'cilantro')!;
    expect(harvestLabel(cilantro)).toBe('60+ days');
  });
});
