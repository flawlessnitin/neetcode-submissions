class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const res: number[] = new Array(nums.length).fill(1);
  // 1. Prefix calculate kr
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    res[i] = prefix;
    prefix *= nums[i];
  }
  // 2. Suffix calculate kr
  let suffix = 1;
  for (let j = nums.length - 1; j >= 0; j--) {
    res[j] *= suffix;
    suffix *= nums[j];
  }

  // 3. resultant array m value push kr (value = prefix * suffix)

  // 4. return resultant array
  return res;
    }
}
