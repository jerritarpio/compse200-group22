import defaultTo from '../src/defaultTo.js';

describe('defaultTo.js', () => {
  test('returns default value for undefined, null, and NaN', () => {
    expect(defaultTo(undefined, 10)).toBe(10);
    expect(defaultTo(null, 10)).toBe(10);
    expect(defaultTo(NaN, 10)).toBe(10);
  });

  test('keeps valid falsy values such as false, 0, and empty string', () => {
    expect(defaultTo(false, true)).toBe(false);
    expect(defaultTo(0, 10)).toBe(0);
    expect(defaultTo('', 'fallback')).toBe('');
  });
});