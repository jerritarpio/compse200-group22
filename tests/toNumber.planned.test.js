import toNumber from '../src/toNumber.js';

describe('toNumber.js - Planned unit tests', () => {
  test('returns float number unchanged', () => {
    expect(toNumber(3.2)).toBe(3.2);
  });

  test('handles Number.MIN_VALUE and Infinity', () => {
    expect(toNumber(Number.MIN_VALUE)).toBe(5e-324);
    expect(toNumber(Infinity)).toBe(Infinity);
  });

  test('converts numeric string and trims whitespace', () => {
    expect(toNumber('3.2')).toBe(3.2);
    expect(toNumber('  42.5  ')).toBe(42.5);
  });

  test('converts binary, octal, and hexadecimal strings', () => {
    expect(toNumber('0b101')).toBe(5);
    expect(toNumber('0o10')).toBe(8);
    expect(toNumber('0x1a')).toBe(26);
  });

  test('returns NaN for invalid signed hex string and non-numeric string', () => {
    expect(toNumber('-0x1a')).toBeNaN();
    expect(toNumber('invalid')).toBeNaN();
  });

  test('returns NaN for Symbol input', () => {
    expect(toNumber(Symbol('price'))).toBeNaN();
  });

  test('converts booleans, null, undefined, and objects with valueOf', () => {
    expect(toNumber(true)).toBe(1);
    expect(toNumber(false)).toBe(0);
    expect(toNumber(null)).toBe(0);
    expect(toNumber(undefined)).toBeNaN();
    expect(toNumber({ valueOf: () => 19.99 })).toBe(19.99);
  });
});