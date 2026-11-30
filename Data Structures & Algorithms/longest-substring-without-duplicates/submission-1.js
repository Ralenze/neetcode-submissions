class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {

        let occIdx = new Map();
        let maxLength = 0;
        let currLength = 0;
        // O(n) to create a last index occurance.
        for (let i = 0; i < s.length; i++){
            if (!occIdx.has(s[i])){
                currLength++;
                if(currLength > maxLength){
                    maxLength = currLength
                }
            }
            else {
                let ind = occIdx.get(s[i]);
                if (ind >= i - currLength){
                currLength = i - ind;
                }
                else {
                    currLength++;
                if(currLength > maxLength){
                    maxLength = currLength
                }
                }
            }
            occIdx.set(s[i], i);

        }
        return maxLength;

    }
}
