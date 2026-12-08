import upperFirst from '../src/upperFirst.js';

describe('upperFirst.js', () => {
  test('converts first character of string to upper case', () => {
    expect(upperFirst('fred')).toBe('Fred');
    expect(upperFirst('FRED')).toBe('FRED');
  });

  test('handles empty string and non-alphabetic leading characters', () => {
    expect(upperFirst('')).toBe('');
    expect(upperFirst('123abc')).toBe('123abc');
  });
});