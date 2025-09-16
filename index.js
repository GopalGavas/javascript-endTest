// 1. Write a function that takes an array of integers and returns a new array containing only the elements that appear more than once.
// Example:
// Input → [4, 5, 9, 4, 9, 2]
// Output → [4, 9]
const repeatedValues = (array) => {
  let repatedArray = [];
  let nonRepatedArray = [];
  for (let index = 0; index < array.length; index++) {
    if (!repatedArray.includes(array[index])) {
      repatedArray.push(array[index]);
    } else {
      nonRepatedArray.push(array[index]);
    }
  }
  return nonRepatedArray;
};
console.log(repeatedValues([4, 5, 9, 4, 9, 2]));

// 2. Write a function to rotate a 2D matrix (n x n) by 90 degrees clockwise.

// Example:
// Input →

// [[1,2,3],
//  [4,5,6],
//  [7,8,9]]

// Output →

// [[7,4,1],
//  [8,5,2],
//  [9,6,3]]

function rotateMatrixClockwise(matrix) {
  for (let i = 0; i < matrix.length; i++) {
    for (let j = i; j < matrix.length; j++) {
      let temp = matrix[i][j];
      matrix[i][j] = matrix[j][i];
      matrix[j][i] = temp;
    }
  }

  for (let i = 0; i < matrix.length; i++) {
    matrix[i].reverse();
  }

  return matrix;
}

const originalMatrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(rotateMatrixClockwise(originalMatrix));

// 3. Binary Search Problem
// Implement binary search to find the index of a given number in a sorted array. If not found, return -1.

// Example:
// Input → [2, 5, 7, 10, 14, 20], target = 10
// Output → 3
const binarySearch = (array, target) => {
  let start = 0;
  let end = array.length - 1;

  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    if (array[mid] === target) {
      return mid;
    } else if (array[mid] < target) {
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }
  return -1;
};

console.log(binarySearch([2, 5, 7, 10, 14, 20], 10));

// 4. Subarray Problem
// Write a function to find the maximum sum of any contiguous subarray of size k.
// Example:
// Input → [2, 1, 5, 1, 3, 2], k = 3
// Output → 9 (5 + 1 + 3)

const maxSubArrayOfSizeK = (array, k) => {
  if (k > array.length) {
    return null;
  }

  let subarraySum = 0;
  let maxSubarraySum = 0;

  for (let i = 0; i < k; i++) {
    subarraySum += array[i];
  }

  maxSubarraySum = subarraySum;

  for (let i = k; i < array.length; i++) {
    subarraySum += array[i] - array[i - k];
    maxSubarraySum = Math.max(subarraySum, maxSubarraySum);
  }

  return maxSubarraySum;
};

// Example usage:
console.log(maxSubArrayOfSizeK([2, 1, 5, 1, 3, 2], 3));

// 5. String Problem
// Write a function to find the longest substring without repeating characters.

// Example:
// Input → "abcabcbb"
// Output → "abc" (length = 3)
// const substring = (string) => {
//   let strArr = string.split("");
//   let newArr = [];
//   for (let index = 0; index < strArr.length; index++) {
//     if (!newArr.includes(strArr[index])) {
//       newArr.push(strArr[index]);
//     }
//   }
//   return newArr.length;
// };

// console.log(substring("abcabcbb"));
