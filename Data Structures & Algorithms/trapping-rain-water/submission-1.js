class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {

        // the 'brute force method'
        // pinpoint leftmost and right most that contain some bar.

        let totalSum = 0;
        let obstacles = 0;
        let index = 0;
        let distance = 0;
        while (index < height.length && height[index] == 0){
            index++;
        }
        if (index == height.length){
            return totalSum;
        }
        let lPos = index;
        let rPos = height.length-1
        while (rPos >=0 && height[rPos]==0){
            rPos--;
        }
        
        let maxL = height[lPos]
        let maxR = height[rPos]
        while (lPos < rPos){
            if (height[rPos] > height[lPos]){
                if (height[lPos]>maxL){
                    maxL= height[lPos]
                }
                totalSum += maxL - height[lPos];
                lPos++;
            }
            else {
                if (height[rPos]>maxR){
                    maxR=height[rPos]
                }
                totalSum+= maxR- height[rPos];
                rPos--;

            }
            
        }
        return totalSum;

    }
}
