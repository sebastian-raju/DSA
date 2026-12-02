// /**
//  * @param {number} n
//  * @return {number}
//  */
// var alternateDigitSum = function(n) {
//     let ODD = 1;
//     let EVEN = 0;
//     let numToString = n.toString();
//     let length = numToString.length;
//     let sum = 0;
//     let mode = length % 2 === 0 ? EVEN : ODD;

//         while(n>0){
//             let rem = n%10;
//             if(mode === EVEN){
//                 sum -= rem;
//                 mode = ODD;
//             }else {
//                 sum += rem;
//                 mode = EVEN;
//             }
//             n = Math.trunc(n/10);
//         }


//     return sum;
// };


/**
 * @param {number} n
 * @return {number}
 */
var alternateDigitSum = function(n) {
    let numToString = n.toString();
    let sum = 0;

    for(let i = 0; i<numToString.length; i++){
        let num = Number(numToString[i]);
        if(i%2 === 0){
            sum += num;
        } else {
            sum -= num;
        }
    }
    return sum;
};

console.log(alternateDigitSum(47))