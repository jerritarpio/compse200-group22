import toNumber from '../src/toNumber.js'

describe('toNumber', () => {
  describe('number inputs', () => {
    test('returns numbers unchanged', () => {
      expect(toNumber(0)).toBe(0)
      expect(toNumber(3.2)).toBe(3.2)
      expect(toNumber(Number.MIN_VALUE)).toBe(Number.MIN_VALUE)
      expect(toNumber(Number.MAX_VALUE)).toBe(Number.MAX_VALUE)
    })

    test('preserves negative zero, infinities, and NaN', () => {
      expect(toNumber(-0)).toBe(-0)
      expect(toNumber(Infinity)).toBe(Infinity)
      expect(toNumber(-Infinity)).toBe(-Infinity)
      expect(toNumber(NaN)).toBeNaN()
    })
  })

  describe('string inputs', () => {
    test('converts decimal and exponent notation', () => {
      expect(toNumber('3.2')).toBe(3.2)
      expect(toNumber('-12')).toBe(-12)
      expect(toNumber('1.25e2')).toBe(125)
    })

    test('trims surrounding whitespace', () => {
      expect(toNumber('  42.5  ')).toBe(42.5)
      expect(toNumber('\n\t7\n')).toBe(7)
    })

    test('converts binary, octal, and hexadecimal strings', () => {
      expect(toNumber('0b101')).toBe(5)
      expect(toNumber('0o10')).toBe(8)
      expect(toNumber('0x1a')).toBe(26)
    })

    test('converts empty strings and preserves negative zero', () => {
      expect(toNumber('')).toBe(0)
      expect(toNumber('   ')).toBe(0)
      expect(toNumber('-0')).toBe(-0)
    })

    test('returns NaN for invalid numeric strings', () => {
      expect(toNumber('invalid')).toBeNaN()
      expect(toNumber('12px')).toBeNaN()
      expect(toNumber('0b102')).toBeNaN()
    })

    test('rejects signed hexadecimal strings', () => {
      expect(toNumber('-0x1a')).toBeNaN()
      expect(toNumber('+0XFF')).toBeNaN()
    })
  })

  describe('other primitive inputs', () => {
    test('converts booleans and null', () => {
      expect(toNumber(true)).toBe(1)
      expect(toNumber(false)).toBe(0)
      expect(toNumber(null)).toBe(0)
    })

    test('returns NaN for undefined and symbols', () => {
      expect(toNumber(undefined)).toBeNaN()
      expect(toNumber(Symbol('value'))).toBeNaN()
    })
  })

  describe('object inputs', () => {
    test('converts objects through valueOf', () => {
      expect(toNumber({ valueOf: () => 19.99 })).toBe(19.99)
      expect(toNumber({ valueOf: () => '8.5' })).toBe(8.5)
    })

    test('converts boxed numbers and arrays', () => {
      expect(toNumber(new Number(7))).toBe(7)
      expect(toNumber([])).toBe(0)
      expect(toNumber([4])).toBe(4)
      expect(toNumber([1, 2])).toBeNaN()
    })

    test('returns NaN when an object cannot be converted to a number', () => {
      expect(toNumber({})).toBeNaN()
    })
  })
})
