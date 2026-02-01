const { unique, flatten, chunk, intersection, difference, shuffle } = require('../src/array-helpers');

describe('Array Helpers', () => {
  describe('unique', () => {
    test('should remove duplicates', () => {
      expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
      expect(unique(['a', 'b', 'a', 'c'])).toEqual(['a', 'b', 'c']);
    });

    test('should handle empty arrays', () => {
      expect(unique([])).toEqual([]);
    });

    test('should handle non-arrays', () => {
      expect(unique(null)).toEqual([]);
      expect(unique('string')).toEqual([]);
    });
  });

  describe('flatten', () => {
    test('should flatten nested arrays', () => {
      expect(flatten([[1, 2], [3, 4]])).toEqual([1, 2, 3, 4]);
      expect(flatten([[1], [2], [3]])).toEqual([1, 2, 3]);
    });

    test('should respect depth parameter', () => {
      expect(flatten([1, [2, [3, [4]]]], 2)).toEqual([1, 2, 3, [4]]);
    });

    test('should handle empty arrays', () => {
      expect(flatten([])).toEqual([]);
    });

    test('should handle non-arrays', () => {
      expect(flatten(null)).toEqual([]);
    });
  });

  describe('chunk', () => {
    test('should split array into chunks', () => {
      expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
      expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']]);
    });

    test('should handle chunk size larger than array', () => {
      expect(chunk([1, 2, 3], 5)).toEqual([[1, 2, 3]]);
    });

    test('should handle invalid inputs', () => {
      expect(chunk([], 2)).toEqual([]);
      expect(chunk([1, 2, 3], 0)).toEqual([]);
      expect(chunk(null, 2)).toEqual([]);
    });
  });

  describe('intersection', () => {
    test('should find common elements', () => {
      expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
      expect(intersection(['a', 'b'], ['b', 'c'])).toEqual(['b']);
    });

    test('should handle no common elements', () => {
      expect(intersection([1, 2], [3, 4])).toEqual([]);
    });

    test('should handle invalid inputs', () => {
      expect(intersection(null, [1, 2])).toEqual([]);
      expect(intersection([1, 2], null)).toEqual([]);
    });
  });

  describe('difference', () => {
    test('should find elements in first array but not second', () => {
      expect(difference([1, 2, 3], [2, 3, 4])).toEqual([1]);
      expect(difference(['a', 'b', 'c'], ['b'])).toEqual(['a', 'c']);
    });

    test('should handle no differences', () => {
      expect(difference([1, 2], [1, 2, 3])).toEqual([]);
    });

    test('should handle invalid inputs', () => {
      expect(difference(null, [1, 2])).toEqual([]);
      expect(difference([1, 2], null)).toEqual([]);
    });
  });

  describe('shuffle', () => {
    test('should return array with same elements', () => {
      const arr = [1, 2, 3, 4, 5];
      const shuffled = shuffle(arr);
      
      expect(shuffled).toHaveLength(arr.length);
      expect(shuffled.sort()).toEqual(arr.sort());
    });

    test('should not modify original array', () => {
      const arr = [1, 2, 3];
      const original = [...arr];
      shuffle(arr);
      
      expect(arr).toEqual(original);
    });

    test('should handle empty arrays', () => {
      expect(shuffle([])).toEqual([]);
    });

    test('should handle non-arrays', () => {
      expect(shuffle(null)).toEqual([]);
    });
  });
});
