import { describe, expect, it } from 'vitest';
import type { Option } from '../types/option';
import { processForDisplay, shuffleOptions } from './weights';

const options: Option[] = [
  { id: 'a', text: '同じ名前', weight: 80 },
  { id: 'empty', text: ' ', weight: 0 },
  { id: 'b', text: '同じ名前', weight: 20 },
];

describe('wheel options', () => {
  it('keeps duplicate labels distinct and aligns source index, weight and color', () => {
    expect(processForDisplay(options, i => 'color-' + i)).toEqual({
      processedOptions: ['同じ名前', '同じ名前'],
      processedWeights: [80, 20],
      processedColors: ['color-0', 'color-1'],
      processedSourceIndices: [0, 1],
    });
  });

  it('uses the caller’s placeholder when no active options remain', () => {
    expect(processForDisplay([], () => 'color-0', 'Add an option')).toEqual({
      processedOptions: ['Add an option'],
      processedWeights: [100],
      processedColors: ['color-0'],
      processedSourceIndices: [0],
    });
  });

  it('shuffles active entries without changing their weights or mutating input', () => {
    const before = structuredClone(options);
    const shuffled = shuffleOptions(options);
    expect(shuffled.slice(0, 2).toSorted((a, b) => a.id.localeCompare(b.id))).toEqual([
      before[0], before[2],
    ]);
    expect(shuffled[2]).toEqual(before[1]);
    expect(options).toEqual(before);
  });
});
