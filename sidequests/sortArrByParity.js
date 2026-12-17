/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArrayByParity = function(nums) {
    let pointer = 0;

    for(let i=0; i<nums.length; i++){
        if(nums[i]%2===0){
            let temp = nums[pointer];
            nums[pointer] = nums[i];
            nums[i] = temp;
            pointer++;
        }
    }
    return nums;
};


console.log(sortArrayByParity([3,1,2,4]));