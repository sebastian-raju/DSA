/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countKDifference = function (nums, k) {
  let total = 0;
  const pair = {};

  for (const val of nums) {
    if (pair[val - k] && pair[val + k]) {
      total += pair[val + k];
      pair[val] = (pair[val] || 0) + 1;
      continue;
    }
    if (pair[val + k]) {
      total += pair[val + k];
    }
    if (k!== 0 && pair[val - k]) {
      total += pair[val - k];
    }
    pair[val] = (pair[val] || 0) + 1;
  }

  return total;
};

console.log(countKDifference([1,2,2,1], 1));
