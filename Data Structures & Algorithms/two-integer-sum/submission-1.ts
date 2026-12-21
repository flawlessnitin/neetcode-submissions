class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        // 1. Khaali Magic Diary banayi jisme "number -> uska index" store hoga
        const seen = new Map<number, number>();

        // 2. Har number ko sirf EK baar dekhenge (i = 0, 1, 2...)
        for(let i = 0; i < nums.length; i++) {
            // 3. Mujhe target poora karne ke liye kaunsa number chahiye?
            const need = target - nums[i];

            // 4. Diary me check karo: kya 'need' pehle se likha hai?
            const matchIndex = seen.get(need);

            // 5. Agar mil gaya (undefined nahi hai), toh dono seats return kar do!
            if(matchIndex != undefined) {
                return [matchIndex, i];
            }

            // 6. Nahi mila, toh current number aur uski seat Diary me likh do
            seen.set(nums[i], i);
        }

        // 7. Agar koi jodi nahi mili toh khaali array return karo
        return [];
    }
}
