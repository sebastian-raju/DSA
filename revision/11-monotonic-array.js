/*
================================ RECAP ================================

PROBLEM: LeetCode 896 "Monotonic Array". Return true if the array only
ever goes one way: never down (increasing) OR never up (decreasing).
Equal neighbours are allowed in BOTH.
  [1, 2, 2, 3] -> true     [6, 5, 4, 4] -> true     [5, 5, 5] -> true
  [1, 3, 2]    -> false    [1, 1, 2]    -> true     [2, 2, 1] -> true
Status: solved on 2026-11-30, but it took many tries. Redo it cold.

KEY IDEA: you only need to compare NEIGHBOURS (nums[i] vs nums[i + 1]).

TRAP 1: guessing the direction BEFORE the loop from nums[0] and nums[1].
  [1, 1, 2] -> first two are equal -> you DON'T know the direction yet.
  Any default you pick (up or down) is wrong half the time.

TRAP 2: "flat" is NOT a direction.
  Flat steps never decide the direction and never break it.
  Putting "equal" in ANY branch (else, >=, its own mode) turns it into one.
  Strict < and > let equal fall through and get skipped for free.

TRAP 3: if / else if with overlapping conditions (>= and <=):
  the FIRST branch that matches wins, so equal always lands in it.

TRAP 4: nesting by accident. `if (a > b) { if (a < b) {...} }`
  The inner if can NEVER run. Up and down must be SEPARATE branches.

Before coding, answer:
  1. At this point in the loop, does my program actually KNOW the direction?
  2. Where do equal values go? Am I using strict < and > ?
  3. Is there a value that clearly means "unknown yet"?

========================================================================
*/
const { check, section } = require("./check");

// EXERCISE 11.1 (predict, don't run): monotonic or not?
const answer111a = null; // [7, 7, 7, 3]
const answer111b = null; // [1, 1, 2, 1]
const answer111c = null; // [4]

// EXERCISE 11.2: LeetCode 896, your way. One loop, no sorting.
function isMonotonic(nums) {}

// EXERCISE 11.3: same problem, a DIFFERENT way.
// RULE: don't decide a direction at all. Only record what you SEE
//       while scanning, then decide. (Two trackers in one pass, like lesson 5.)
function isMonotonicTwoFacts(nums) {}

// EXERCISE 11.4: stretch. Describe the array with one word:
//   "increasing"  went up at least once, never down
//   "decreasing"  went down at least once, never up
//   "flat"        never went up or down (includes [] and [x])
//   "neither"     went both ways
function describe(nums) {}

// ---------------------------------------------------------------------
section("11.1 predict");
check("[7,7,7,3]", answer111a, true);
check("[1,1,2,1]", answer111b, false);
check("[4]", answer111c, true);

const cases = [
  [[1, 2, 2, 3], true],
  [[6, 5, 4, 4], true],
  [[1, 3, 2], false],
  [[5], true],
  [[], true],
  [[5, 5, 5], true],
  [[2, 2, 1], true],
  [[1, 1, 2], true],
  [[1, 1, 0, 0], true],
  [[-5, -5, -3, 10], true],
  [[3, 3, 4, 2], false],
  [[1, 1, 1, 2, 2, 0], false],
  [[2, 1, 2], false],
];

section("11.2 isMonotonic");
for (const [a, want] of cases) check(JSON.stringify(a), isMonotonic(a), want);

section("11.3 isMonotonicTwoFacts");
for (const [a, want] of cases) check(JSON.stringify(a), isMonotonicTwoFacts(a), want);

section("11.4 describe");
check("[1,2,2,3]", describe([1, 2, 2, 3]), "increasing");
check("[1,1,2]", describe([1, 1, 2]), "increasing");
check("[6,5,4,4]", describe([6, 5, 4, 4]), "decreasing");
check("[2,2,1]", describe([2, 2, 1]), "decreasing");
check("[5,5,5]", describe([5, 5, 5]), "flat");
check("[4]", describe([4]), "flat");
check("[]", describe([]), "flat");
check("[1,3,2]", describe([1, 3, 2]), "neither");
check("[1,1,2,1]", describe([1, 1, 2, 1]), "neither");
