function extraLongFactorials(n) {
    // Write your code here
    let product = BigInt(1);
    for(let i=n; i>0; i--){
        product = BigInt(product) * BigInt(i);
    }
    return String(BigInt(product));
}


console.log(extraLongFactorials(25))