class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let size = nums.length;
  let start = 0;
  let end = size - 1;
  // Galti 1: `minimum = -1` rakhne par agar array mein sab positive numbers hon (jaise [4, 5, 0, 1]),
  // toh `minimum > nums[mid]` (-1 > 0) false ho jata hai. Isliye `nums[0]` se initialize karo:
  // let minimum = -1;
  let minimum = nums[0];
  while (start <= end) {
    let mid = Math.floor(start + (end - start) / 2);
    if (nums[mid] >= nums[0]) {
      start = mid + 1;
      // Galti 2: Loop ke andar baar-baar `minimum = nums[0]` karne se pehle mila hua chhota
      // minimum overwrite ho jata hai (jaise [4, 5, 0, 1, 2, 3] mein 0 wapas 4 ban jata hai).
      // minimum = nums[0];
    } else {
      end = mid - 1;
      if (minimum > nums[mid]) {
        minimum = nums[mid];
      }
    }
  }
  return minimum;
    }
}
