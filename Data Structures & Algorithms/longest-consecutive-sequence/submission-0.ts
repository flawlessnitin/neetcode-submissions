class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if (nums.length === 0) return 0;

        const numsDup = [...nums].sort((a, b) => a - b);
        
        let init = numsDup[0]!;
        let count = 1;
        let maxCount = 1;

        for (let i = 1; i < numsDup.length; i++) {
            const curr = numsDup[i]!;

            // Duplicate numbers ko skip karo
            if (curr === init) {
            continue;
            }

            // Agar consecutive number hai toh count badhao
            if (curr === init + 1) {
            count++;
            init = curr;
            } else {
            // Sequence tootne par naye number se count restart karo
            count = 1;
            init = curr;
            }

            // Har step par ab tak ka sabse bada sequence track karo
            maxCount = Math.max(maxCount, count);
        }

        return maxCount;
    }
}
