/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */



var nthUglyNumber = function (n, a, b, c) {
    let smallest = Math.min(a, b, c);
    let count = 0;
    let target = 0;
    for (let i = smallest; i < Math.pow(10, 9); i++) {
        if (i % a === 0 || i % b === 0 || i % c === 0) {
            count++;
            if (count === n) {
                target = i;
                break;
            }
        }
    }
    return target;
};

console.log(nthUglyNumber(5, 2, 2, 2))