class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let m = matrix.length;
        let result = false;
        for(let i = 0; i < m; i++) {
            let n = matrix[i].length;
            let start = 0;
            let end = n - 1;
            while(start <= end) {
                let mid = Math.floor(start + (end - start) / 2);
                if(matrix[i][mid] === target) {
                    return true;
                } 

                if(matrix[i][mid] > target) {
                    end = mid - 1;
                } else {
                    start = mid + 1;
                }
            }
        }
        return false;
    }
}
