/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
var reverseString = function(s) {
    let last = s.length - 1;
    for(let i=0; i < last-i; i++){
        let temp = s[i];
        s[i] = s[last-i];
        s[last-i] = temp;
    }
    return s;
};


console.log(reverseString(["H","a","n","n","a"]));