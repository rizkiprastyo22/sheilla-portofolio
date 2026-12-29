import { describe, expect, it } from 'vitest';
import { CONTENT_EN } from './content.en';
import { CONTENT_ID } from './content.id';

function keys(v: unknown, prefix = ''): string[] {
  if (Array.isArray(v)) return v.flatMap((x, i) => keys(x, `${prefix}[${i}]`));
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => keys(x, prefix ? `${prefix}.${k}` : k));
  return [prefix];
}
function strings(v: unknown): string[] {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(strings);
  if (v && typeof v === 'object') return Object.values(v).flatMap(strings);
  return [];
}

describe('content parity', () => {
  it('EN and ID have identical key structure', () => {
    expect(keys(CONTENT_ID)).toEqual(keys(CONTENT_EN));
  });
  it('no empty strings in either language', () => {
    expect(strings(CONTENT_EN).every((s) => s.trim().length > 0)).toBe(true);
    expect(strings(CONTENT_ID).every((s) => s.trim().length > 0)).toBe(true);
  });
  it('case ids and categories match across languages', () => {
    expect(CONTENT_ID.cases.items.map((c) => c.id)).toEqual(CONTENT_EN.cases.items.map((c) => c.id));
    expect(CONTENT_ID.cases.items.map((c) => c.cat)).toEqual(CONTENT_EN.cases.items.map((c) => c.cat));
  });
});
