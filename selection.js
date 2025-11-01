// selection.js

/**
 * selectionSort:
 * Sorts an array in ascending order using the Selection Sort algorithm.
 *
 * Idea:
 *   - Repeatedly find the smallest remaining element
 *     and move it to the front of the unsorted portion.
 *
 * Example:
 *   selectionSort([4, 20, 12, 10, 7, 9]);
 *   => [4, 7, 9, 10, 12, 20]
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(1)  (in-place)
 */
function selectionSort(arr) {
  // Outer loop: iterate over each position in the array
  for (let i = 0; i < arr.length; i++) {
    // Assume the current index is the smallest
    let lowest = i;

    // Inner loop: check every element *after* i
    for (let j = i + 1; j < arr.length; j++) {
      // If we find a smaller value, update the index of the lowest
      if (arr[j] < arr[lowest]) {
        lowest = j;
      }
    }

    // After scanning the rest of the array,
    // if a smaller value was found, swap it into position i
    if (i !== lowest) {
      let temp = arr[i];
      arr[i] = arr[lowest];
      arr[lowest] = temp;
    }
  }

  // Return the sorted array
  return arr;
}

module.exports = selectionSort;
