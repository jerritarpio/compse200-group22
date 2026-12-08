import filter from '../src/filter.js';

describe('filter.js', () => {
  test('filters array of product/user objects by predicate', () => {
    const users = [
      { user: 'barney', active: true },
      { user: 'fred', active: false },
    ];
    expect(filter(users, ({ active }) => active)).toEqual([
      { user: 'barney', active: true },
    ]);
  });

  test('returns empty array when no elements match', () => {
    expect(filter([1, 3, 5], (n) => n % 2 === 0)).toEqual([]);
  });

  test('handles empty array and null input', () => {
    expect(filter([], (n) => n > 0)).toEqual([]);
    expect(filter(null, (n) => n > 0)).toEqual([]);
  });
});