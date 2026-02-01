/**
 * Advanced mathematical operations
 * @module advanced-math
 */

/**
 * Calculate the power of a number
 * @param {number} base - The base number
 * @param {number} exponent - The exponent
 * @returns {number} The result of base raised to exponent
 */
function power(base, exponent) {
  if (!Number.isFinite(base) || !Number.isFinite(exponent)) {
    throw new Error('Both base and exponent must be finite numbers');
  }
  return Math.pow(base, exponent);
}

/**
 * Calculate the square root of a number
 * @param {number} num - The number to find square root of
 * @returns {number} The square root
 * @throws {Error} If number is negative
 */
function sqrt(num) {
  if (num < 0) {
    throw new Error('Cannot calculate square root of negative number');
  }
  return Math.sqrt(num);
}

/**
 * Calculate factorial of a number
 * @param {number} n - The number to calculate factorial for
 * @returns {number} The factorial
 * @throws {Error} If number is negative or not an integer
 */
function factorial(n) {
  if (n < 0) {
    throw new Error('Factorial is not defined for negative numbers');
  }
  if (!Number.isInteger(n)) {
    throw new Error('Factorial requires an integer input');
  }
  
  if (n === 0 || n === 1) {
    return 1;
  }
  
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Calculate the absolute value
 * @param {number} num - The number
 * @returns {number} The absolute value
 */
function abs(num) {
  return Math.abs(num);
}

/**
 * Round a number to specified decimal places
 * @param {number} num - The number to round
 * @param {number} decimals - Number of decimal places (default: 0)
 * @returns {number} The rounded number
 */
function round(num, decimals = 0) {
  const multiplier = Math.pow(10, decimals);
  return Math.round(num * multiplier) / multiplier;
}

module.exports = {
  power,
  sqrt,
  factorial,
  abs,
  round,
};
