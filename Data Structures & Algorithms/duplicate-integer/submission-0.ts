class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}     
     */
    hasDuplicate(nums: number[]): boolean {
        // ek Map bana jo iske elements ke count ko store kare
  const seem = new Map<number, number>();

  // iterate kar array ke elements pe
  for(let i = 0; i < nums.length; i++) {
    // agar element already Map m hai, return true
    if(seem.has(nums[i])) {
      return true;
    }
    // agar nahi hai, add kar Map m
    seem.set(nums[i], 1);
  }
  return false;
    }
}
