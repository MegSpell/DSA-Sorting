// insertionSort.js

/**
 * insertionSort:
 * Sorts an array in ascending order using the Insertion Sort algorithm.
 *
 * Idea:
 *   - Build the sorted portion of the array one element at a time.
 *   - For each element, "insert" it into its correct position
 *     among the already-sorted elements to its left.
 *
 * Example:
 *   insertionSort([4, 20, 12, 10, 7, 9]);
 *   => [4, 7, 9, 10, 12, 20]
 *
 * Time Complexity:
 *   - Worst/Average: O(n^2)
 *   - Best (already sorted): O(n)
 * Space Complexity: O(1)  (in-place)
 */
function insertionSort(arr) {
  // Start at index 1, since index 0 is trivially "sorted"
  for (let i = 1; i < arr.length; i++) {
    // Store the current element we want to insert
    let currentVal = arr[i];

    // j will walk backward through the sorted portion
    let j = i - 1;

    // While we're not at the start AND currentVal is smaller than arr[j],
    // shift arr[j] one position to the right to make space
    while (j >= 0 && arr[j] > currentVal) {
      arr[j + 1] = arr[j];
      j--;
    }

    // Insert currentVal into the "hole" left after shifting
    arr[j + 1] = currentVal;
  }

  // Return the sorted array
  return arr;
}

module.exports = insertionSort;
