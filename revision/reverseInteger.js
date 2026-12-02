const num = 0;

function reverseInteger(n){
    let MIN = -2147483648;
    let MAX = 2147483647;
    let temp = n;
    if(n <= MIN){
        return 0;
    }
    
    temp = Math.abs(n);
    
    let reverse = 0;
    let original = n;

    while(temp > 0){
        let rem = temp % 10;
        if(reverse > MAX/10){
            return 0;
        }
        reverse = reverse * 10 + rem;
        temp = Math.trunc(temp/10);
    }
    return original >= 0 ? reverse : -reverse;
}


const result = reverseInteger(num);
console.log(result);