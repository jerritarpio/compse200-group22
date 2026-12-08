import reduce from '../src/reduce.js';

describe('reduce.js', () => {
  test('sums an array with initial accumulator', () => {
    expect(reduce([1, 2, 3], (sum, n) => sum + n, 0)).toBe(6);
  });

  test('sums an array without initial accumulator', () => {
    expect(reduce([1, 2, 3], (sum, n) => sum + n)).toBe(6);
  });

  test('reduces an object into grouped keys', () => {
    const res = reduce(
      { a: 1, b: 2, c: 1 },
      (result, value, key) => {
        (result[value] || (result[value] = [])).push(key);
        return result;
      },
      {}
    );
    expect(res).toEqual({ '1': ['a', 'c'], '2': ['b'] });
  });

  test('handles empty array and null safely', () => {
    expect(reduce([], (sum, n) => sum + n, 0)).toBe(0);
    expect(reduce(null, (sum, n) => sum + n, 0)).toBe(0);
  });
});