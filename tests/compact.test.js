import compact from '../src/compact.js';

describe('compact.js', () => {
  test('removes all falsy values from array', () => {
    expect(compact([0, 1, false, 2, '', 3, null, undefined, NaN])).toEqual([1, 2, 3]);
  });

  test('returns empty array when all elements are falsy or input is empty', () => {
    expect(compact([false, 0, '', null, undefined, NaN])).toEqual([]);
    expect(compact([])).toEqual([]);
  });
});