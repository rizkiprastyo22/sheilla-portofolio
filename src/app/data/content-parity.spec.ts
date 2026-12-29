import { contentEn } from './content.en';
import { contentId } from './content.id';

// Paritas EN/ID wajib (penyelarasan 2026-12-29): struktur key dan jumlah
// item tiap section harus sama di kedua bahasa.
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, shape(v)]));
  }
  return typeof value;
}

describe('content parity EN/ID', () => {
  it('has identical key structure in both languages', () => {
    expect(shape(contentEn)).toEqual(shape(contentId));
  });
});
