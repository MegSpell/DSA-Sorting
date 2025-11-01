// mergeSort.js

/**
 * Merges two *sorted* arrays into one *sorted* array without mutating inputs.
 * Runs in O(n + m) time and O(n + m) space.
 *
 * Example:
 *   merge([1,3,4,5], [2,4,6,8])  // -> [1,2,3,4,4,5,6,8]
 */
function merge(arr1, arr2) {
  let i = 0; // pointer for arr1
  let j = 0; // pointer for arr2
  const result = []; // merged sorted result

  // Step 1: Walk through both arrays as long as both have elements left
  while (i < arr1.length && j < arr2.length) {
    // Compare the elements at current pointers
    if (arr1[i] <= arr2[j]) {
      // Push the smaller (or equal) one and move pointer forward
      result.push(arr1[i]);
      i++;
    } else {
      result.push(arr2[j]);
      j++;
    }
  }

  // Step 2: Once one array is exhausted, push any remaining items from the other
  // Only one of these loops will actually run
  while (i < arr1.length) {
    result.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    result.push(arr2[j]);
    j++;
  }

  // Step 3: Return the merged sorted array
  return result;
}

/**
 * Recursively sorts an array using the Merge Sort algorithm.
 *
 * Steps:
 *   1. Base case: arrays with 0 or 1 element are already sorted
 *   2. Split array into two halves
 *   3. Recursively sort each half
 *   4. Merge the two sorted halves
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
function mergeSort(arr) {
  // Base case: arrays of length <= 1 are already sorted
  if (arr.length <= 1) return arr;

  // Split array roughly in half
  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid);

  // Recursively sort both halves
  const sortedLeft = mergeSort(left);
  const sortedRight = mergeSort(right);

  // Merge sorted halves and return the result
  return merge(sortedLeft, sortedRight);
}

module.exports = { merge, mergeSort };
