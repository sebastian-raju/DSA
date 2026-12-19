/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(nums) {
    let pointer = 0;
    for(let i=1; i<nums.length; i++){
        if(nums[pointer]=== 0 && nums[i] === 0){
            continue;
        } else if(nums[pointer] === 0){
            let temp = nums[pointer];
            nums[pointer] = nums[i];
            nums[i] = temp;
        }
        pointer++;
    }

    return nums;
};


console.log(moveZeroes([0,1,0,3,12]));