class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {

        // use modulos here!
        let length = matrix.length;
        let rowLength = matrix[0].length;
        // our total size is m * n;
        let left = 0; 
        let right = length * rowLength - 1;

        while (left <= right){
            let middle = Math.floor((left+right)/2);
            let row = Math.floor(middle/rowLength);
            let col = middle % rowLength;
            if (matrix[row][col] == target){
                return true;
            }
            if (matrix[row][col] > target){
                right = middle-1;
            }
            else {
                left = middle+1;
            }
        }
        return false;
    }
}
