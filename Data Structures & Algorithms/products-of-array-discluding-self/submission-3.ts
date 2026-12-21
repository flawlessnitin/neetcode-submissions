class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const res: number[] = [];
        let sum = 1;
        let count = 0;
        for(let i = 0; i < nums.length; i++) {
            if(nums[i] !== 0) {
                sum *= nums[i];
            } else {
                count++;
            }
        }
        for(let j = 0; j < nums.length; j++) {
            if(nums[j] != 0 && count >= 1) {
                res.push(0);
            } else if(nums[j] == 0 && count == 1) {
                res.push(sum);
            } else if(nums[j] == 0 && count > 1) {
                res.push(0);
            } else {
                res.push(sum / nums[j]);
            }
        }
        return res;
    }
}
