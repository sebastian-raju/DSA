/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
  let pointer = 0;
  let count = 0;
  for (let i = 1; i < nums.length; i++) {
    if (nums[pointer] === nums[i]) {
        if(count === 0){
            nums[pointer + 1] = nums[i];
            count += 1;
            pointer++;

        }
    } else{
        nums[pointer + 1] = nums[i];
        count = 0;
        pointer++;
    }
  }
  return pointer + 1;
};

console.log(removeDuplicates([0, 0, 1, 1, 1, 1, 2, 3, 3]));

// ---- Simpler version (no count) — from Claude, for comparison ----
// Same pointer meaning as your version: pointer = index of the LAST kept element.
// The last two kept elements are nums[pointer - 1] and nums[pointer].
// The array is sorted, so if nums[i] equals nums[pointer - 1], then
// nums[pointer] is that value too → 2 copies already kept → skip.
//
// var removeDuplicates = function (nums) {
//   let pointer = 0;
//   for (let i = 1; i < nums.length; i++) {
//     if (pointer < 1 || nums[i] !== nums[pointer - 1]) {
//       nums[pointer + 1] = nums[i];
//       pointer++;
//     }
//   }
//   return pointer + 1;
// };