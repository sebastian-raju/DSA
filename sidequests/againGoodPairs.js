/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function (nums) {
  let total = 0;
  let pair = {};

  for (let i = 0; i < nums.length; i++) {
    let count = pair[nums[i]] || 0;
    total += count;
    pair[nums[i]] = count + 1;
  }

  return total;
};

console.log(numIdenticalPairs([1, 1, 1, 1]));
