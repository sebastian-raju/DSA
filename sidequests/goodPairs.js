/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function (nums) {
  let total = 0;
  const pair = {};

  for (const [i, val] of nums.entries()) {
        total += (pair[val] || 0);
        pair[val] = (pair[val] || 0) + 1;
  }
  return total;
};

console.log(numIdenticalPairs([1, 1, 1, 1]));
