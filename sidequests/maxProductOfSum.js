/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let largest = -Infinity;
    let secondLargest = -Infinity;
    for(const val of nums){
        if(val > largest){
            secondLargest = largest;
            largest = val;
        } else if (val > secondLargest){
            secondLargest = val;
        }
    }
    return ((largest - 1) * (secondLargest - 1));
};


console.log(maxProduct([1,5,4,5]));