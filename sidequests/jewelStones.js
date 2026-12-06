/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function(jewels, stones) {
    let total = 0;
    const setJewels = new Set(jewels);
    for(const stone of stones){
        if(setJewels.has(stone)){
            total += 1;
        }
    }
    return total;
};


console.log(numJewelsInStones("aA", "aAAbbbb"))