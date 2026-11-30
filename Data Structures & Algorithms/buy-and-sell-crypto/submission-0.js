class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        if (prices.length ==1){
            return 0;
        }
        let currMin = prices[0];
        let maxProfit = 0;
        for (let i = 1; i < prices.length; i++){
            let profit = prices[i]-currMin;
            if (profit > maxProfit){
                maxProfit = profit;
            }
            if (prices[i] < currMin){
                currMin = prices[i]
            }
        }

        return maxProfit
    }
}
