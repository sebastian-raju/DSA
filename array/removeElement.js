/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
// var removeElement = function (nums, val) {
//   let pointer = 0;

//   for (let i = 0; i < nums.length; i++) {
//     if(nums[i] === val){
//         continue;
//     }
//     if(nums[pointer] === val){
//         let temp = nums[pointer];
//         nums[pointer] = nums[i];
//         nums[i] = temp;
//     }
//     pointer++;
//   }
//   console.log(nums);
//   return pointer;
// };


var removeElement = function (nums, val) {
  let pointer = 0;

  for(let i=0; i<nums.length; i++){
    if(nums[i] !== val){
        nums[pointer] = nums[i];
        pointer++;
    }
  }
  console.log(nums);
  return pointer;
};

console.log(removeElement([0,1, 2,3,5], 2));
