// radixSort.js

/**
 * ---------- Helpers ----------
 */

/**
 * getDigit(num, place):
 * Returns the digit at `place` (0 = ones, 1 = tens, 2 = hundreds, ...).
 * Example: getDigit(4321, 0) -> 1, getDigit(4321, 2) -> 3
 */
function getDigit(num, place) {
  // Use absolute value so negatives don't break digit extraction
  return Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
}

/**
 * digitCount(num):
 * Returns how many digits are in `num`.
 * Example: digitCount(0) -> 1, digitCount(7) -> 1, digitCount(1234) -> 4
 */
function digitCount(num) {
  if (num === 0) return 1;
  // floor(log10(abs(num))) + 1 counts digits for positive/negative integers
  return Math.floor(Math.log10(Math.abs(num))) + 1;
}

/**
 * mostDigits(arr):
 * Returns the maximum number of digits found in any number of the array.
 * Example: mostDigits([1, 10, 100]) -> 3
 */
function mostDigits(arr) {
  let max = 0;
  for (let num of arr) {
    max = Math.max(max, digitCount(num));
  }
  return max;
}

/**
 * ---------- radixSort (LSD) ----------
 *
 * Core idea (Least Significant Digit first):
 *  1) Determine how many passes we need (most digits in the array).
 *  2) For each digit place (ones, tens, hundreds, ...):
 *     - Put numbers into 10 buckets [0..9] based on that digit.
 *     - Concatenate the buckets in order to rebuild the array.
 *
 * Time:  O(k * n), where k = number of digits in the largest number
 * Space: O(n + k), for buckets and rebuilt list
 *
 * Notes:
 *  - Classic LSD radix sort assumes non-negative integers.
 *  - Below, we add a small enhancement to handle negatives by:
 *      a) sorting negatives by absolute value,
 *      b) reversing that sorted list and re-negating,
 *      c) then concatenating with the non-negative sorted list.
 */
function radixSort(nums) {
  if (!Array.isArray(nums) || nums.length <= 1) return nums;

  // Split into negatives and non-negatives to handle signs cleanly
  const negatives = [];
  const nonNegatives = [];
  for (let n of nums) {
    if (n < 0) negatives.push(-n); // store as positive for sorting
    else nonNegatives.push(n);
  }

  // Sort the non-negative portion using standard radix
  const sortedNonNeg = lsdRadix(nonNegatives);

  // Sort the negative portion by absolute value, then reverse & re-negate
  // (Because -100 should come before -2 in ascending order)
  const sortedNegAbs = lsdRadix(negatives);
  const sortedNegatives = sortedNegAbs.reverse().map((n) => -n);

  // Concatenate negatives first (ascending) then non-negatives
  return [...sortedNegatives, ...sortedNonNeg];
}

/**
 * lsdRadix(arr):
 * Standard LSD radix sort for **non-negative** integers.
 * Expects all numbers >= 0.
 */
function lsdRadix(arr) {
  if (arr.length <= 1) return arr;

  const maxDigitCount = mostDigits(arr);

  // Perform one pass per digit place
  for (let k = 0; k < maxDigitCount; k++) {
    // Initialize 10 buckets for digits 0..9
    const buckets = Array.from({ length: 10 }, () => []);

    // Distribute numbers into buckets by the k-th digit
    for (let i = 0; i < arr.length; i++) {
      const digit = getDigit(arr[i], k);
      buckets[digit].push(arr[i]);
    }

    // Rebuild the array by concatenating buckets in order
    arr = [].concat(...buckets);
  }

  return arr;
}

module.exports = { getDigit, digitCount, mostDigits, radixSort };
