/*
================================ RECAP ================================

PROBLEMS: palindrome number (no strings) + LeetCode 7 "Reverse Integer".
Status: solved once on 2026-11-30, but it took MANY tries. Redo it cold.

DIGIT TOOLKIT:
  num % 10              -> last digit            (1234 -> 4)
  Math.trunc(num / 10)  -> drop last digit       (1234 -> 123)
  rev * 10 + d          -> add d to the END      (12, 3 -> 123)
  Doing the first two to num and the third to rev REVERSES the number.

TRAP 1: JS does NOT chain comparisons.
  low <= x <= high   is read as   (low <= x) <= high   -> true/false <= high
  -> almost always true. Write two comparisons joined with && or ||.

TRAP 2: inside vs outside (the one you mixed up most).
  INSIDE  the range:  low <= v && v <= high     (BOTH must be true)
  OUTSIDE the range:  v < low  || v > high      (ONE is enough)
  Flip the operator AND the signs together, never just one of them.
  Quick test: plug in 0 (inside) and 9999999999 (outside). Different answers?

TRAP 3: 32-bit range is [-2147483648, 2147483647]   (lopsided!)
  MAX = 2**31 - 1 = 2147483647
  MIN = -(2**31)  = -2147483648        (-2**31 is a SyntaxError in JS)
  2**31 = 2147483648 is ONE TOO BIG.

TRAP 4: "can't store 64-bit numbers" = no value may EVER go over MAX,
  not even inside an if.  Check BEFORE the risky operation, using only
  values that already fit:
    rev * 10 + d > MAX          ❌ builds the big number to check it
    rev > Math.trunc(MAX / 10)  ✅ never builds it
    Math.abs(x) > MAX           ❌ Math.abs(MIN) is already too big
    x === MIN                   ✅ checks the original value

Before coding, answer:
  1. Which operations in my code could go over MAX?
  2. For each one: what check, using ONLY safe values, goes BEFORE it?
  3. Am I asking "inside?" or "outside?" -> which operator?

========================================================================
*/
const { check, section } = require("./check");

// EXERCISE 9.1 (predict, don't run): what does each expression give?
//   a)  1 < 3 < 2
//   b)  -10 <= 50 <= 5
const answer91a = null; // true or false
const answer91b = null; // true or false

// EXERCISE 9.2: is v inside [low, high]? (both ends allowed)
function isInside(v, low, high) {}

// EXERCISE 9.3: is v outside [low, high]?
// RULE: don't call isInside and don't use "!". Write the condition yourself.
function isOutside(v, low, high) {}

// EXERCISE 9.4: palindrome number. RULES: no strings, no arrays, ONE loop.
function isPalindrome(num) {}

// EXERCISE 9.5: would rev * 10 + d go over MAX (2147483647)?
// RULE: you may NOT compute rev * 10 anywhere. Think about the
//       edge case where rev is exactly 214748364. Which d is still ok?
function willOverflow(rev, d) {}

// EXERCISE 9.6: LeetCode 7 from scratch. Return 0 on overflow.
// RULE: no variable may ever hold a value outside the 32-bit range.
//       The checks below only see your answers, so check this rule
//       yourself with the 3 questions in the recap.
function reverse(x) {}

// ---------------------------------------------------------------------
section("9.1 predict");
check("1 < 3 < 2", answer91a, true);
check("-10 <= 50 <= 5", answer91b, true);

section("9.2 isInside");
check("5 in [1, 10]", isInside(5, 1, 10), true);
check("1 in [1, 10] (low end)", isInside(1, 1, 10), true);
check("10 in [1, 10] (high end)", isInside(10, 1, 10), true);
check("0 in [1, 10]", isInside(0, 1, 10), false);
check("11 in [1, 10]", isInside(11, 1, 10), false);

section("9.3 isOutside");
check("5 out of [1, 10]", isOutside(5, 1, 10), false);
check("1 out of [1, 10] (low end)", isOutside(1, 1, 10), false);
check("10 out of [1, 10] (high end)", isOutside(10, 1, 10), false);
check("0 out of [1, 10]", isOutside(0, 1, 10), true);
check("11 out of [1, 10]", isOutside(11, 1, 10), true);

section("9.4 isPalindrome");
check("121", isPalindrome(121), true);
check("1221", isPalindrome(1221), true);
check("7", isPalindrome(7), true);
check("0", isPalindrome(0), true);
check("10", isPalindrome(10), false);
check("123", isPalindrome(123), false);
check("-121", isPalindrome(-121), false);

section("9.5 willOverflow");
check("0, 5", willOverflow(0, 5), false);
check("214748363, 9", willOverflow(214748363, 9), false);
check("214748364, 7 (= MAX exactly)", willOverflow(214748364, 7), false);
check("214748364, 8", willOverflow(214748364, 8), true);
check("214748365, 0", willOverflow(214748365, 0), true);
check("964632435, 1", willOverflow(964632435, 1), true);

section("9.6 reverse");
check("123", reverse(123), 321);
check("-123", reverse(-123), -321);
check("120", reverse(120), 21);
check("0", reverse(0), 0);
check("1534236469 (overflow)", reverse(1534236469), 0);
check("1463847412 (just fits)", reverse(1463847412), 2147483641);
check("-1563847412 (overflow)", reverse(-1563847412), 0);
check("-2147483648 (MIN)", reverse(-2147483648), 0);
