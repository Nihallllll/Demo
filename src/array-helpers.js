/**
 * Array utility functions
 * @module array-helpers
 */

/**
 * Remove duplicates from an array
 * @param {Array} arr - The input array
 * @returns {Array} Array with duplicates removed
 */
function unique(arr) {
  if (!Array.isArray(arr)) {
    return [];
  }
  return [...new Set(arr)];
}

/**
 * Flatten a nested array
 * @param {Array} arr - The nested array
 * @param {number} depth - Maximum depth to flatten (default: 1)
 * @returns {Array} Flattened array
 */
function flatten(arr, depth = 1) {
  if (!Array.isArray(arr)) {
    return [];
  }
  return arr.flat(depth);
}

/**
 * Chunk an array into smaller arrays of specified size
 * @param {Array} arr - The input array
 * @param {number} size - The chunk size
 * @returns {Array} Array of chunks
 */
function chunk(arr, size) {
  if (!Array.isArray(arr) || size < 1) {
    return [];
  }
  
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

/**
 * Get the intersection of two arrays
 * @param {Array} arr1 - First array
 * @param {Array} arr2 - Second array
 * @returns {Array} Common elements
 */
function intersection(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return [];
  }
  return arr1.filter(item => arr2.includes(item));
}

/**
 * Get the difference between two arrays
 * @param {Array} arr1 - First array
 * @param {Array} arr2 - Second array
 * @returns {Array} Elements in arr1 but not in arr2
 */
function difference(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return [];
  }
  return arr1.filter(item => !arr2.includes(item));
}

/**
 * Shuffle an array randomly
 * @param {Array} arr - The input array
 * @returns {Array} Shuffled array
 */
function shuffle(arr) {
  if (!Array.isArray(arr)) {
    return [];
  }
  
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

module.exports = {
  unique,
  flatten,
  chunk,
  intersection,
  difference,
  shuffle,
};
