// You have an array of numbers and a number k.
// Return true if two equal numbers are at most k index apart.
// i.e. nums[i] === nums[j] and Math.abs(i - j) <= k
// Example:
// Input: nums = [1, 2, 3, 1], k = 3
// Output: true
// Why? 1 is at index 0 and 3, distance is 3

// Input: nums = [1, 2, 3, 1, 2, 3], k = 2
// Output: false
// Why? Every repeat is 3 indexes away

// Brute force: check the next k numbers for every number. O(n * k)
function containsNearbyDuplicateBrute(nums, k) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j <= i + k && j < nums.length; j++) {
      if (nums[i] === nums[j]) return true;
    }
  }
  return false;
}

// console.log(containsNearbyDuplicateBrute([1, 2, 3, 1], 3)); // true

// Map: remember the last index of every number. O(n)
function containsNearbyDuplicate(nums, k) {
  const lastIndex = new Map();

  for (let i = 0; i < nums.length; i++) {
    if (lastIndex.has(nums[i]) && i - lastIndex.get(nums[i]) <= k) {
      return true;
    }
    lastIndex.set(nums[i], i);
  }

  return false;
}

// Sliding window: keep only the last k numbers in a set. O(n)
function containsNearbyDuplicateWindow(nums, k) {
  const window = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (window.has(nums[i])) return true;

    window.add(nums[i]);

    // window is bigger than k, remove the oldest number
    if (window.size > k) {
      window.delete(nums[i - k]);
    }
  }

  return false;
}

console.log(containsNearbyDuplicate([1, 2, 3, 1], 3)); // true
console.log(containsNearbyDuplicateWindow([1, 0, 1, 1], 1)); // true
console.log(containsNearbyDuplicateWindow([1, 2, 3, 1, 2, 3], 2)); // false
