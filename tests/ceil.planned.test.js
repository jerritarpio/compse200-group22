import ceil from '../src/ceil.js';

describe('ceil.js - Planned unit tests (Phase 1 test plan)', () => {
  test('rounds up decimal number to whole number when precision is omitted', () => {
    expect(ceil(4.006)).toBe(5);
  });

  test('rounds product price up to two decimal places', () => {
    expect(ceil(6.004, 2)).toBe(6.01);
  });

  test('rounds up with negative precision', () => {
    expect(ceil(6040, -2)).toBe(6100);
  });

  test('keeps exact two-decimal price unchanged', () => {
    expect(ceil(12.50, 2)).toBe(12.5);
  });

  test('keeps zero price input as zero', () => {
    expect(ceil(0, 2)).toBe(0);
  });

  test('rounds negative decimal number up (Phase 1 planned expectation)', () => {
    expect(ceil(-4.006, 2)).toBe(-4.01);
  });

  test('handles price given as a numeric text string', () => {
    expect(ceil('19.99', 2)).toBe(19.99);
  });

  test('returns NaN for invalid text price input', () => {
    expect(ceil('abc', 2)).toBeNaN();
  });

  test('handles null input without a crash', () => {
    expect(ceil(null, 2)).toBe(0);
  });

  test('returns NaN for undefined price parameter', () => {
    expect(ceil(undefined, 2)).toBeNaN();
  });
});