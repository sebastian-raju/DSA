/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isMonotonic = function (nums) {
  let mode = null;
  const ASC = 0;
  const DESC = 1;
  for (let i = 0; i < nums.length - 1; i++) {
    if (nums[i] < nums[i + 1]) {
      if (mode === null) {
        mode = ASC;
      }
      if (mode === DESC) {
        return false;
      }
    } else if (nums[i] > nums[i + 1]) {
      if (mode === null) {
        mode = DESC;
      }
      if (mode === ASC) {
        return false;
      }
    }
  }

  return true;
};
