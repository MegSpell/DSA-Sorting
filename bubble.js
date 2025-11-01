function bubbleSort(arr) {
  // Loop through the array multiple times
  // Each pass ensures that the largest element "bubbles up" to the end
  for (let i = arr.length; i > 0; i--) {
    // Keep track if we made any swaps in this pass
    // If no swaps happen, the array is already sorted
    let noSwaps = true;

    // Compare each pair of adjacent elements
    for (let j = 0; j < i - 1; j++) {
      // If current element is greater than the next, swap them
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        // Mark that we made a swap
        noSwaps = false;
      }
    }

    // Optimization: stop early if no swaps were made in a pass
    if (noSwaps) break;
  }

  // Return the sorted array
  return arr;
}

module.exports = bubbleSort;
