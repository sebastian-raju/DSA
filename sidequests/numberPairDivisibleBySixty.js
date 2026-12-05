/**
 * @param {number[]} time
 * @return {number}
 */
var numPairsDivisibleBy60 = function(time) {
    let total = 0;
    const pair = {};   // remainder -> how many earlier songs had it

    for (let i = 0; i < time.length; i++) {
        const r = time[i] % 60;             // 150 -> 30, 60 -> 0
        const need = (60 - r) % 60;         // partner's remainder; % 60 turns 60 into 0
        total += pair[need] || 0;           // pair with every earlier song that has it
        pair[r] = (pair[r] || 0) + 1;       // record the REMAINDER, not the raw time
    }

    return total;
};


console.log(numPairsDivisibleBy60([30,20,150,100,40])); // 3
console.log(numPairsDivisibleBy60([60,60,60])); // 3
