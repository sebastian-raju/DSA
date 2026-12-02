
// function validPalindrome(str){
//     let strConv = str.replace(/[^a-zA-Z0-9]/g, '');
//     let finalStr = strConv.toLowerCase();


//     for(let i=0; i < finalStr.length/2; i++){
//         if(finalStr[i] !== finalStr[finalStr.length-1 - i]){
//             return false;
//         }
//     }
//     return true;
// }


function validPalindrome(str){
    let left = 0;
    let right = str.length - 1;
    const isCleanRegex = /^[a-zA-Z0-9]/;


    while(left < right){
       if(!isCleanRegex.test(str[left])){
        left++;
       }
       else if(!isCleanRegex.test(str[right])){
        right--;
       }
       else if(str[left].toLowerCase() === str[right].toLowerCase()){
        left++
        right--
       }
       else{
        return false;
       }
    }
    return true;
}


const result = validPalindrome("A man, a plan, a canal: Panama");
console.log(result);