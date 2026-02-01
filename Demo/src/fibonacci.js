/**
 * Fibonacci sequence calculator
 * @module fibonacci
 */

/**
 * Calculate the nth fibonacci number
 * @param {number} n - The position in fibonacci sequence
 * @returns {number} The fibonacci number at position n
 * @throws {Error} If n is negative
 */
function fibonacci(n) {
  if (n < 0) {
    throw new Error('Fibonacci is not defined for negative numbers');
  }
  
  if (n === 0 || n === 1) {
    return n;
  }
  
  return fibonacci(n - 1) + fibonacci(n - 2);
}

/**
 * Generate fibonacci sequence up to n terms
 * @param {number} n - Number of terms to generate
 * @returns {number[]} Array of fibonacci numbers
 */
function fibonacciSequence(n) {
  if (n <= 0) {
    return [];
  }
  
  const sequence = [0];
  if (n === 1) {
    return sequence;
  }
  
  sequence.push(1);
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  
  return sequence;
}

/**
 * Check if a number is a fibonacci number
 * @param {number} num - The number to check
 * @returns {boolean} True if the number is in fibonacci sequence
 */
function isFibonacci(num) {
  if (num < 0) {
    return false;
  }
  
  // A number is Fibonacci if one of (5*n^2 + 4) or (5*n^2 - 4) is a perfect square
  const check1 = 5 * num * num + 4;
  const check2 = 5 * num * num - 4;
  
  return isPerfectSquare(check1) || isPerfectSquare(check2);
}

/**
 * Helper function to check if a number is a perfect square
 * @param {number} n - The number to check
 * @returns {boolean} True if n is a perfect square
 */
function isPerfectSquare(n) {
  const sqrt = Math.sqrt(n);
  return sqrt === Math.floor(sqrt);
}

module.exports = {
  fibonacci,
  fibonacciSequence,
  isFibonacci,
};
