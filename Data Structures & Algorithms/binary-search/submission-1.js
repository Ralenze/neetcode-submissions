class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let left = 0;
        let right = nums.length-1;
        while (left <= right){
            let select = Math.floor((left+right)/2);
            if (nums[select] == target){
                return select;
            }
            if (nums[select] < target){
                left = select + 1;
            }
            else {
                right = select - 1;
            }
        }
    
    return -1  
    }
}
