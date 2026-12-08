import chunk from '../src/chunk.js';

describe('chunk.js', () => {
  test('splits array into chunks of given size', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']]);
    expect(chunk(['a', 'b', 'c', 'd'], 3)).toEqual([['a', 'b', 'c'], ['d']]);
  });

  test('handles size larger than array length and default size 1', () => {
    expect(chunk(['a', 'b'], 5)).toEqual([['a', 'b']]);
    expect(chunk(['a', 'b'])).toEqual([['a'], ['b']]);
  });

  test('returns empty array for zero, negative size, empty array, or null', () => {
    expect(chunk(['a', 'b'], 0)).toEqual([]);
    expect(chunk(['a', 'b'], -1)).toEqual([]);
    expect(chunk([], 2)).toEqual([]);
    expect(chunk(null, 2)).toEqual([]);
  });
});