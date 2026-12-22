class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
            if (matrix.length === 0 || matrix[0].length === 0) return false;
            let start = 0;
            let end = matrix.length * matrix[0].length - 1;
            while(start <= end) {
                let mid = Math.floor(start + (end - start) / 2);
                let row = Math.floor(mid / matrix[0].length);
                let col = Math.floor(mid % matrix[0].length);
                if(matrix[row][col] == target) {
                return true;
                }
                if(matrix[row][col] > target) {
                end = mid - 1;
                } else {
                start = mid + 1;
                }
            }
            return false;
    }
}
