/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
  const length = s.length;
  const ALNUM = /[a-z0-9]/i;
  const isAlphaNum = (ch) => ALNUM.test(ch);

  let left = 0;
  let right = length - 1;

  while (left < right) {
    if (!isAlphaNum(s[left])) {
      left++;
      continue;
    }
    if (!isAlphaNum(s[right])) {
      right--;
      continue;
    }
    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }
    left++;
    right--;
  }

  return true;
};

console.log(isPalindrome("No lemon, no melon"));
