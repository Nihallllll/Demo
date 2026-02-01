const { capitalize, reverse, isPalindrome, wordCount, truncate } = require('../src/string-utils');

describe('String Utils', () => {
  describe('capitalize', () => {
    test('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('WORLD')).toBe('World');
    });

    test('should handle empty strings', () => {
      expect(capitalize('')).toBe('');
      expect(capitalize(null)).toBe('');
    });

    test('should handle single character', () => {
      expect(capitalize('a')).toBe('A');
    });
  });

  describe('reverse', () => {
    test('should reverse string correctly', () => {
      expect(reverse('hello')).toBe('olleh');
      expect(reverse('12345')).toBe('54321');
    });

    test('should handle empty strings', () => {
      expect(reverse('')).toBe('');
      expect(reverse(null)).toBe('');
    });

    test('should handle palindromes', () => {
      expect(reverse('noon')).toBe('noon');
    });
  });

  describe('isPalindrome', () => {
    test('should detect palindromes', () => {
      expect(isPalindrome('racecar')).toBe(true);
      expect(isPalindrome('noon')).toBe(true);
      expect(isPalindrome('A man a plan a canal Panama')).toBe(true);
    });

    test('should detect non-palindromes', () => {
      expect(isPalindrome('hello')).toBe(false);
      expect(isPalindrome('world')).toBe(false);
    });

    test('should handle empty strings', () => {
      expect(isPalindrome('')).toBe(false);
      expect(isPalindrome(null)).toBe(false);
    });
  });

  describe('wordCount', () => {
    test('should count words correctly', () => {
      expect(wordCount('hello world')).toBe(2);
      expect(wordCount('one two three four')).toBe(4);
    });

    test('should handle multiple spaces', () => {
      expect(wordCount('hello    world')).toBe(2);
      expect(wordCount('  spaced  out  ')).toBe(2);
    });

    test('should handle empty strings', () => {
      expect(wordCount('')).toBe(0);
      expect(wordCount('   ')).toBe(0);
      expect(wordCount(null)).toBe(0);
    });

    test('should handle single word', () => {
      expect(wordCount('hello')).toBe(1);
    });
  });

  describe('truncate', () => {
    test('should truncate long strings', () => {
      expect(truncate('hello world', 8)).toBe('hello...');
      expect(truncate('this is a long string', 10)).toBe('this is...');
    });

    test('should not truncate short strings', () => {
      expect(truncate('hello', 10)).toBe('hello');
      expect(truncate('hi', 5)).toBe('hi');
    });

    test('should use custom suffix', () => {
      expect(truncate('hello world', 8, '…')).toBe('hello w…');
    });

    test('should handle empty strings', () => {
      expect(truncate('', 5)).toBe('');
      expect(truncate(null, 5)).toBe('');
    });
  });
});
