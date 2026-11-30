// /**
//  * @param {number} x
//  * @return {number}
//  */
// var reverse = function (x) {
//   let reversed = 0;
//   let posVal = x;
//   if (x < 0) {
//     posVal = Math.abs(x);
//   }

//   while (posVal > 0) {
//     let rem = posVal % 10;
//     reversed = reversed * 10 + rem;
//     posVal = Math.trunc(posVal / 10);
//   }
//   const result = x < 0 ? reversed * -1 : reversed;
//   if(-(2**31) <= result && result <= 2**31 - 1){
//     return result;
//   }
//   return 0;
// };

// /**
//  * @param {number} x
//  * @return {number}
//  */
// var reverse = function(x) {
//     let reversed = 0;
//     let posVal = x;
//     if(x < 0){
//         posVal = Math.abs(x);
//     }

//     while(posVal > 0){
//         let rem = posVal%10;
//         reversed = reversed * 10 + rem;
//         posVal = Math.trunc(posVal/10);
//     }
//     const result = x < 0 ? reversed * -1 : reversed;
//     if(result <= -(2**31) || result >= 2**31){
//         return 0;
//     }
//     return result;
// };

/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
  const MAX = 2147483647;
  const MIN = -2147483648;
  let reversed = 0;
  let posVal = x;
  if (x < 0) {
    if(x === MIN){
        return 0;
    }
    posVal = Math.abs(x);
  }

  while (posVal > 0) {
    let rem = posVal % 10;
    if (reversed > MAX / 10) {
      return 0;
    }
    reversed = reversed * 10 + rem;
    posVal = Math.trunc(posVal / 10);
  }
  const result = x < 0 ? -reversed : reversed;
  return result;
};
