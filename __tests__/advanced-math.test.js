const { power, sqrt, factorial, abs, round } = require('../src/advanced-math');

describe('Advanced Math', () => {
  describe('power', () => {
    test('should calculate power correctly', () => {
      expect(power(2, 3)).toBe(8);
      expect(power(5, 2)).toBe(25);
      expect(power(10, 0)).toBe(1);
    });

    test('should handle negative exponents', () => {
      expect(power(2, -1)).toBe(0.5);
    });

    test('should throw error for invalid inputs', () => {
      expect(() => power(Infinity, 2)).toThrow('Both base and exponent must be finite numbers');
      expect(() => power(2, NaN)).toThrow('Both base and exponent must be finite numbers');
    });
  });

  describe('sqrt', () => {
    test('should calculate square root correctly', () => {
      expect(sqrt(4)).toBe(2);
      expect(sqrt(9)).toBe(3);
      expect(sqrt(0)).toBe(0);
    });

    test('should throw error for negative numbers', () => {
      expect(() => sqrt(-1)).toThrow('Cannot calculate square root of negative number');
    });
  });

  describe('factorial', () => {
    test('should calculate factorial correctly', () => {
      expect(factorial(0)).toBe(1);
      expect(factorial(1)).toBe(1);
      expect(factorial(5)).toBe(120);
      expect(factorial(3)).toBe(6);
    });

    test('should throw error for negative numbers', () => {
      expect(() => factorial(-1)).toThrow('Factorial is not defined for negative numbers');
    });

    test('should throw error for non-integers', () => {
      expect(() => factorial(3.5)).toThrow('Factorial requires an integer input');
    });
  });

  describe('abs', () => {
    test('should return absolute value', () => {
      expect(abs(-5)).toBe(5);
      expect(abs(5)).toBe(5);
      expect(abs(0)).toBe(0);
    });
  });

  describe('round', () => {
    test('should round to integer by default', () => {
      expect(round(3.7)).toBe(4);
      expect(round(3.2)).toBe(3);
    });

    test('should round to specified decimal places', () => {
      expect(round(3.14159, 2)).toBe(3.14);
      expect(round(2.5678, 3)).toBe(2.568);
    });
  });
});
