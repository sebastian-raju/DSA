/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countKDifference = function(nums, k) {
    let total = 0;
    const pair = {};

    for(let i=0; i<nums.length; i++){
        if(pair[nums[i] + k]){
            total += pair[nums[i] + k];
        }
        if(pair[nums[i] - k]){
            total += pair[nums[i] - k];
        }
        pair[nums[i]] = (pair[nums[i]] || 0) + 1;
    }
    return total;
};


console.log(countKDifference([3,2,1,5,4], 2)) 