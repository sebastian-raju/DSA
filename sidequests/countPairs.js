/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countKDifference = function (nums, k) {
  let count = 0;
  let pair = {};

  for(let i = 0; i< nums.length; i++){
    if(pair[nums[i]] === undefined){
        pair[nums[i]] = 1;
    } else {
        pair[nums[i]] += 1;
    }
    if(pair[(nums[i] - k)]){
        count += pair[nums[i] - k];
    } if (pair[nums[i] + k]){
        count += pair[nums[i] + k];
    }
  }
  return count;
};

console.log(countKDifference([1,1,2,2,3,3], 1));
