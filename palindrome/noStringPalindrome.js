let num = 545

function noStringPalindrome(num){
    if(num < 0){
        return false;
    }
    if(num <= 9){
        return true;
    }
    let original = num;
    let reversed = 0;
    while(num >0){
        let rem = num%10;
        reversed = reversed * 10 + rem;
        num = Math.trunc(num/10);
    }
    return original === reversed;
}


const result = noStringPalindrome(num);
console.log(result);