import isEmpty from '../src/isEmpty.js';

describe('isEmpty.js', () => {
  test('returns true for null, undefined, booleans, and numbers', () => {
    expect(isEmpty(null)).toBe(true);
    expect(isEmpty(undefined)).toBe(true);
    expect(isEmpty(true)).toBe(true);
    expect(isEmpty(42)).toBe(true);
  });

  test('checks arrays, strings, and plain objects', () => {
    expect(isEmpty([])).toBe(true);
    expect(isEmpty([1, 2])).toBe(false);
    expect(isEmpty('')).toBe(true);
    expect(isEmpty('abc')).toBe(false);
    expect(isEmpty({})).toBe(true);
    expect(isEmpty({ a: 1 })).toBe(false);
  });

  test('checks Map and Set collections', () => {
    expect(isEmpty(new Map())).toBe(true);
    expect(isEmpty(new Map([['a', 1]]))).toBe(false);
    expect(isEmpty(new Set())).toBe(true);
    expect(isEmpty(new Set([1]))).toBe(false);
  });
});