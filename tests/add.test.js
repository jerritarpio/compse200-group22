import add from '../src/add.js';

describe('add.js', () => {
  test('adds two positive numbers', () => {
    expect(add(6, 4)).toBe(10);
  });

  test('adds negative numbers and decimals', () => {
    expect(add(-6, 4)).toBe(-2);
    expect(add(-6, -4)).toBe(-10);
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });

  test('handles undefined arguments using default values', () => {
    expect(add(5, undefined)).toBe(5);
    expect(add(undefined, 5)).toBe(5);
    expect(add(undefined, undefined)).toBe(0);
  });
});