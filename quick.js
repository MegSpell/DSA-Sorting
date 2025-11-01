// quick.js

/**
 * pivot:
 * Partition the array in-place so that:
 *   - all values < pivot are moved to the left,
 *   - all values > pivot are moved to the right,
 *   - pivot ends up in its final sorted position.
 *
 * We choose the first element as the pivot for simplicity.
 * Returns the final index of the pivot.
 *
 * Time:  O(n)
 * Space: O(1) (in-place)
 */
function pivot(arr, start = 0, end = arr.length - 1) {
  // swap helper (in-place)
  function swap(a, i, j) {
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }

  const pivotVal = arr[start];
  // swapIdx marks the boundary where the next "smaller than pivot" should go
  let swapIdx = start;

  // Walk the rest of the range, growing the "smaller" side when needed
  for (let i = start + 1; i <= end; i++) {
    if (arr[i] < pivotVal) {
      swapIdx++;
      swap(arr, swapIdx, i);
    }
  }

  // Place pivot between the <pivot and >pivot sections
  swap(arr, start, swapIdx);

  return swapIdx;
}

/**
 * quickSort:
 * Sorts an array in ascending order using Quick Sort (in-place).
 *
 * Steps:
 *   1) Choose a pivot (first element here).
 *   2) Partition around the pivot (using pivot()).
 *   3) Recursively quickSort left and right partitions.
 *
 * Average Time: O(n log n)
 * Worst Time:   O(n^2) (e.g., already-sorted with first-element pivot)
 * Space:        O(log n) average for recursion stack
 */
function quickSort(arr, left = 0, right = arr.length - 1) {
  // Base case: no work if the subarray has fewer than 2 elements
  if (left < right) {
    // Partition and get the pivot's final index
    const pivotIndex = pivot(arr, left, right);

    // Recursively sort elements left of pivot
    quickSort(arr, left, pivotIndex - 1);

    // Recursively sort elements right of pivot
    quickSort(arr, pivotIndex + 1, right);
  }
  return arr;
}

module.exports = { pivot, quickSort };
