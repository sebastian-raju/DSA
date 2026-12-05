/**
 * @param {number} num
 * @return {number}
 */
var addDigits = function(num) {
    let total = 0;
    while(num > 0){
        let rem = num % 10;
        total += rem;
        num = Math.trunc(num/10);
        if(num === 0 && total >= 10){
            num = total;
            total = 0;
        }
    }

    return total;
};

console.log(addDigits(19));