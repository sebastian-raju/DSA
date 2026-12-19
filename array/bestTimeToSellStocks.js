/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let buy = prices.at(0);
    let profit = 0;
    for(let i=1; i<prices.length; i++){
        if(buy > prices[i]){
            buy = prices[i];
        }
        else if((prices[i] - buy) > profit) {
            profit = prices[i] - buy;
        }
    }

    return profit;
};


console.log(maxProfit([7,6,4,3,1]));