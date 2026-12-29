class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {
        // max width rightwards
        let rS = new Array(heights.length)
        let lS = new Array(heights.length);
        let stack = [];
        for (let i = 0; i < heights.length; i++){
            let currHeight = heights[i]
            while (stack.length > 0){
                let top = stack.at(-1);
                if (heights[top] > currHeight){
                    rS[top] = i;
                    stack.pop();
                }
                else {
                    break;
                }

            }
            stack.push(i);
        }
        while (stack.length > 0){
            let top = stack.pop();
            rS[top] = rS.length;
        }
        for (let i = heights.length -1; i >=0; i--){
            let currHeight = heights[i]
            while (stack.length > 0){
                let top = stack.at(-1);
                if (heights[top] > currHeight){
                    lS[top] = i;
                    stack.pop();
                }
                else {
                    break;
                }
            }
            stack.push(i);
        }
        while (stack.length > 0){
            let top = stack.pop();
            lS[top] = -1;
        } 
        let maxSize = new Array(heights.length);
        let maxArea = 0;
        for (let i = 0; i < maxSize.length; i++){
            let currArea = (rS[i] - lS[i] - 1) * heights[i];
            maxArea = Math.max(currArea,maxArea)
        }  


        return maxArea;   
    }
    
}
