import ceil from '../src/ceil.js'

describe('ceil', () => {
  describe('rounding to whole numbers', () => {
    test('rounds fractional values up', () => {
      expect(ceil(4.006)).toBe(5)
      expect(ceil(4)).toBe(4)
      expect(ceil(-4.006)).toBe(-4)
      expect(ceil(-4)).toBe(-4)
    })

    test('uses the smallest integer greater than or equal to the input', () => {
      expect(ceil(0.1)).toBe(1)
      expect(ceil(-0.1)).toBe(-0)
      expect(ceil(-1.1)).toBe(-1)
    })
  })

  describe('precision', () => {
    test('rounds up to positive decimal precision', () => {
      expect(ceil(6.004, 2)).toBe(6.01)
      expect(ceil(1.234, 1)).toBe(1.3)
      expect(ceil(1.2, 2)).toBe(1.2)
    })

    test('rounds up to negative precision', () => {
      expect(ceil(6040, -2)).toBe(6100)
      expect(ceil(1234, -1)).toBe(1240)
      expect(ceil(-6040, -2)).toBe(-6000)
    })

    test('treats null precision like omitted precision', () => {
      expect(ceil(4.006, null)).toBe(5)
    })
  })

  describe('boundary and special numeric values', () => {
    test('preserves zero and the sign of negative zero', () => {
      expect(ceil(0)).toBe(0)
      expect(ceil(-0)).toBe(-0)
      expect(ceil(-0.1, 0)).toBe(-0)
    })

    test('handles infinities and NaN', () => {
      expect(ceil(Infinity)).toBe(Infinity)
      expect(ceil(-Infinity)).toBe(-Infinity)
      expect(ceil(NaN)).toBeNaN()
    })

    test('handles very large and very small values', () => {
      expect(ceil(Number.MAX_VALUE)).toBe(Number.MAX_VALUE)
      expect(ceil(Number.MIN_VALUE)).toBe(1)
      expect(ceil(Number.MIN_VALUE, 2)).toBe(0.01)
    })
  })

  describe('coercion and invalid inputs', () => {
    test('accepts numeric strings and null input', () => {
      expect(ceil('19.99', 2)).toBe(19.99)
      expect(ceil(null, 2)).toBe(0)
    })

    test('returns NaN for non-numeric strings and undefined', () => {
      expect(ceil('not a number', 2)).toBeNaN()
      expect(ceil(undefined, 2)).toBeNaN()
    })
  })
})
