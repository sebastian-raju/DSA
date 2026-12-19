/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndex = function (nums) {
  let largest = -Infinity;
  let secondLargest = -Infinity;
  let largestIndex = 0;

  for (const [i, val] of nums.entries()) {
    if (largest < val) {
      secondLargest = largest;
      largest = val;
      largestIndex = i;
    } else if (secondLargest < val && largest !== val) {
      secondLargest = val;
    }
  }

  if (
    largest !== -Infinity &&
    secondLargest !== -Infinity &&
    largest / 2 >= secondLargest
  ) {
    return largestIndex;
  } else {
    return -1;
  }
};

console.log(dominantIndex([0, 0, 0, 1]));
