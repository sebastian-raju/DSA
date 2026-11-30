/*
================================ RECAP ================================

PROBLEM: LeetCode 125 "Valid Palindrome". Keep only letters and digits,
ignore case, then check if it reads the same both ways.
  "A man, a plan, a canal: Panama" -> "amanaplanacanalpanama" -> true
  "ab, ba" -> "abba" -> true          (ONE string, not "ab" vs "ba")
Status: solved on 2026-11-30, but it took many tries. Redo it cold.

VERSION 1 (O(n) space): clean first, then the normal palindrome loop.
  cleaned = s.replace(/[^a-z0-9]/gi, "").toLowerCase()

VERSION 2 (O(1) space): two pointers on the ORIGINAL string, skip as you go.

TRAP 1: pointers declared INSIDE the loop are RESET every time.
  for (...) { let left = i; let right = n - 1 - i; ... }   ❌ skips forgotten
  let left = 0, right = n - 1;  while (left < right) {...} ✅ skips remembered
  i and n-1-i move TOGETHER. Skipping needs each arrow to move ALONE.

TRAP 2: with real left/right variables the loop condition is just
  left < right          (NOT left < right - left, that's the old i formula)

TRAP 3: runs of junk like ", " need MORE than one skip.
  `if (...) left++`              ❌ skips only one
  `if (...) { left++; continue }` ✅ back to the top, recheck left < right
  (an inner `while (left < right && ...)` also works)

TRAP 4: allowlist, not blocklist.
  ignored = [" ", ",", ":", "."]   ❌ there's always another char (! ' - @ #)
  /[a-z0-9]/i.test(ch)             ✅ letters/digits are a small fixed set

Before coding, answer:
  1. Where do left and right live, inside or outside the loop?
  2. What happens on "ab, ba" when left lands on ',' then ' '?
  3. Am I listing what to KEEP or what to THROW AWAY?

========================================================================
*/
const { check, section } = require("./check");

// EXERCISE 10.1 (predict, don't run): what is the cleaned string?
const answer101a = null; // "Madam, I'm Adam!" -> ?
const answer101b = null; // ":=)"              -> ?

// EXERCISE 10.2: true if ch is a letter or a digit.
function isAlphaNum(ch) {}

// EXERCISE 10.3: Version 1, clean first, then check. Any loop is fine.
function isPalindromeClean(s) {}

// EXERCISE 10.4: Version 2. RULES: no replace, no split, no new string,
//                no array. Only left, right and your helper.
function isPalindromeTwoPointer(s) {}

// ---------------------------------------------------------------------
section("10.1 predict");
check("Madam, I'm Adam!", answer101a, "madamimadam");
check(":=)", answer101b, "");

section("10.2 isAlphaNum");
check("a", isAlphaNum("a"), true);
check("Z", isAlphaNum("Z"), true);
check("7", isAlphaNum("7"), true);
check("space", isAlphaNum(" "), false);
check("!", isAlphaNum("!"), false);
check("'", isAlphaNum("'"), false);

const cases = [
  ["A man, a plan, a canal: Panama", true],
  ["race a car", false],
  ["ab, ba", true],
  ["0P", false],
  ["a.", true],
  ["...a", true],
  [".,", true],
  ["", true],
  ["Madam, I'm Adam!", true],
  ["a-b@B#a", true],
  ["ab", false],
];

section("10.3 isPalindromeClean");
for (const [s, want] of cases) check(JSON.stringify(s), isPalindromeClean(s), want);

section("10.4 isPalindromeTwoPointer");
for (const [s, want] of cases) check(JSON.stringify(s), isPalindromeTwoPointer(s), want);
