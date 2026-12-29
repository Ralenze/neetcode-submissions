class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        // create a loop. We should store the index (as accessing the value is easy enough)
        let results=new Array(temperatures.length)
        let stack = [];
        for (let i in temperatures){
            while (stack.length > 0){
                let top = stack.pop();
                if (temperatures[i] > temperatures[top]){
                    results[top] = i - top;
                }
                else {
                    stack.push(top);
                    break;
                }

            }
            stack.push(i);
        }
        // another loop for everything in stack that hasnt been added, we will set them to zero.
        while (stack.length > 0){
            let top = stack.pop();
            results[top] = 0;
        }

        return results;
    }
}
