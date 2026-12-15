/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
  let pointer = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[pointer] < nums[i]) {
      nums[pointer + 1] = nums[i];
      pointer += 1;
    }
  }
  console.log(nums);
  return pointer + 1;
};

console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));
console.log(removeDuplicates([1, 1, 2]));
