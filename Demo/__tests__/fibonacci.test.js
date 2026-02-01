const { fibonacci, fibonacciSequence, isFibonacci } = require('../src/fibonacci');

describe('Fibonacci Calculator', () => {
  describe('fibonacci()', () => {
    test('should return 0 for n=0', () => {
      expect(fibonacci(0)).toBe(0);
    });

    test('should return 1 for n=1', () => {
      expect(fibonacci(1)).toBe(1);
    });

    test('should calculate correct fibonacci numbers', () => {
      expect(fibonacci(2)).toBe(1);
      expect(fibonacci(3)).toBe(2);
      expect(fibonacci(4)).toBe(3);
      expect(fibonacci(5)).toBe(5);
      expect(fibonacci(6)).toBe(8);
      expect(fibonacci(7)).toBe(13);
      expect(fibonacci(10)).toBe(55);
    });

    test('should throw error for negative numbers', () => {
      expect(() => fibonacci(-1)).toThrow('Fibonacci is not defined for negative numbers');
      expect(() => fibonacci(-5)).toThrow('Fibonacci is not defined for negative numbers');
    });
  });

  describe('fibonacciSequence()', () => {
    test('should return empty array for n <= 0', () => {
      expect(fibonacciSequence(0)).toEqual([]);
      expect(fibonacciSequence(-1)).toEqual([]);
    });

    test('should return [0] for n=1', () => {
      expect(fibonacciSequence(1)).toEqual([0]);
    });

    test('should generate correct fibonacci sequence', () => {
      expect(fibonacciSequence(5)).toEqual([0, 1, 1, 2, 3]);
      expect(fibonacciSequence(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
      expect(fibonacciSequence(10)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
    });

    test('should handle edge cases', () => {
      expect(fibonacciSequence(2)).toEqual([0, 1]);
      expect(fibonacciSequence(3)).toEqual([0, 1, 1]);
    });
  });

  describe('isFibonacci()', () => {
    test('should identify fibonacci numbers correctly', () => {
      expect(isFibonacci(0)).toBe(true);
      expect(isFibonacci(1)).toBe(true);
      expect(isFibonacci(2)).toBe(true);
      expect(isFibonacci(3)).toBe(true);
      expect(isFibonacci(5)).toBe(true);
      expect(isFibonacci(8)).toBe(true);
      expect(isFibonacci(13)).toBe(true);
      expect(isFibonacci(21)).toBe(true);
      expect(isFibonacci(34)).toBe(true);
      expect(isFibonacci(55)).toBe(true);
    });

    test('should identify non-fibonacci numbers correctly', () => {
      expect(isFibonacci(4)).toBe(false);
      expect(isFibonacci(6)).toBe(false);
      expect(isFibonacci(7)).toBe(false);
      expect(isFibonacci(9)).toBe(false);
      expect(isFibonacci(10)).toBe(false);
      expect(isFibonacci(15)).toBe(false);
    });

    test('should return false for negative numbers', () => {
      expect(isFibonacci(-1)).toBe(false);
      expect(isFibonacci(-5)).toBe(false);
    });
  });
});
