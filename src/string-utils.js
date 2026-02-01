/**
 * String utility functions
 * @module string-utils
 */

/**
 * Capitalize the first letter of a string
 * @param {string} str - The input string
 * @returns {string} The capitalized string
 */
function capitalize(str) {
  if (!str || typeof str !== 'string') {
    return '';
  }
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Reverse a string
 * @param {string} str - The input string
 * @returns {string} The reversed string
 */
function reverse(str) {
  if (!str || typeof str !== 'string') {
    return '';
  }
  return str.split('').reverse().join('');
}

/**
 * Check if a string is a palindrome
 * @param {string} str - The input string
 * @returns {boolean} True if palindrome, false otherwise
 */
function isPalindrome(str) {
  if (!str || typeof str !== 'string') {
    return false;
  }
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

/**
 * Count the number of words in a string
 * @param {string} str - The input string
 * @returns {number} The word count
 */
function wordCount(str) {
  if (!str || typeof str !== 'string') {
    return 0;
  }
  return str.trim().split(/\s+/).filter(word => word.length > 0).length;
}

/**
 * Truncate a string to a specified length
 * @param {string} str - The input string
 * @param {number} maxLength - The maximum length
 * @param {string} suffix - The suffix to append (default: '...')
 * @returns {string} The truncated string
 */
function truncate(str, maxLength, suffix = '...') {
  if (!str || typeof str !== 'string') {
    return '';
  }
  if (str.length <= maxLength) {
    return str;
  }
  return str.slice(0, maxLength - suffix.length) + suffix;
}

module.exports = {
  capitalize,
  reverse,
  isPalindrome,
  wordCount,
  truncate,
};
