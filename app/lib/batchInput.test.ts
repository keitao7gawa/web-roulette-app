import { describe, expect, it } from 'vitest';
import { parseBatchInput } from './batchInput';

describe('parseBatchInput', () => {
  it('accepts mixed list syntax and CRLF without losing intentional repeats', () => {
    const raw = '  - りんご\r\n1. バナナ\r\n\r\n* みかん\r\n2) バナナ\r\n  梨  \r\n+ 桃';
    expect(parseBatchInput(raw)).toEqual(['りんご', 'バナナ', 'みかん', 'バナナ', '梨', '桃']);
  });

  it('keeps only the first 200 entries by default', () => {
    const lines = Array.from({ length: 250 }, (_, i) => 'item ' + (i + 1));
    expect(parseBatchInput(lines.join('\n'))).toEqual(lines.slice(0, 200));
  });

  it('does not turn blank input into an option', () => {
    expect(parseBatchInput('  \r\n\t')).toEqual([]);
  });
});
