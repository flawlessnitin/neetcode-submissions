class Solution {
    search(nums: number[], target: number): number {
        let start = 0;
        let end = nums.length - 1;
        let index = -1;

        while (start <= end) {
            const mid = Math.floor(start + (end - start) / 2);

            if (nums[mid] >= target) {
                if (nums[mid] === target) {
                    index = mid;
                }
                end = mid - 1;
            } else {
                start = mid + 1;
            }
        }

        return index;
    }
}