/**
 * @param {number} n
 * @return {number}
 */
var alternateDigitSum = function(n) {
    let sum = 0;
    let strNum = String(n);
    for(let i = 0; i<strNum.length; i++){
        if(i%2 === 0){
            sum += Number(strNum[i])
        }else{
            sum -= Number(strNum[i])
        }
    }
    return sum;
};



console.log(alternateDigitSum(111))