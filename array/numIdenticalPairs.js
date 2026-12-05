/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function(nums) {
    const numObj = {};
    let total = 0;
    for(let i=0; i<nums.length; i++){
         const count = numObj[nums[i]] || 0;
         total += count;
         numObj[nums[i]] = count + 1;
    }
    return total;
};


console.log(numIdenticalPairs([1,2,3,1,1,3])); // 4
console.log(numIdenticalPairs([1,1,1,1])); // 6
console.log(numIdenticalPairs([1,2,3])); // 0
