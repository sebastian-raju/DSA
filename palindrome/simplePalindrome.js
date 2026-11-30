let num = 123321;

function simplePalindrome(num) {
  if (num < 0) {
    return false;
  }
  if (num < 10) {
    return true;
  }
  let arr = num.toString().split("");
  let n = arr.length;
  for (const [i] of arr.entries()) {
    if (i >= n - 1 - i) {
        return true;
    }
    if (arr[i] !== arr[n - 1 - i]) {
      return false;
    }
  }
  return true;
}

const result = simplePalindrome(num);
console.log(result);
