class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        if (k === 0 || nums.length === 0) {
    return [];
  }

  // Step 1: Har number kitni baar aaya hai, woh Map me gino
  // Example: [1, 2, 2, 3, 3, 3] -> Map { 1 => 1, 2 => 2, 3 => 3 }
  const counts = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i]!;
    if (counts.has(num)) {
      const oldCount = counts.get(num)!;
      counts.set(num, oldCount + 1);
    } else {
      counts.set(num, 1);
    }
  }

  // Step 2: Ek "buckets" array banao jahan index = number kitni baar aaya (frequency)
  // Koi bhi number zyada se zyada `nums.length` baar hi aa sakta hai,
  // isliye index 0 se `nums.length` tak khali lists banao.
  const buckets: number[][] = [];
  for (let i = 0; i <= nums.length; i++) {
    buckets.push([]);
  }

  // Har number ko uske count wale index (bucket) me daal do
  // Example: 3 teen baar aaya hai, toh buckets[3] me 3 daal do
  for (const [num, count] of counts) {
    buckets[count]!.push(num);
  }

  // Step 3: Sabse bade index (sabse zyada baar aaye numbers) se peeche ki taraf chalo
  // Aur tab tak numbers `result` me daalte jao jab tak `k` numbers na mil jayein
  const result: number[] = [];
  for (let freq = buckets.length - 1; freq >= 1; freq--) {
    const bucket = buckets[freq]!;
    for (let i = 0; i < bucket.length; i++) {
      result.push(bucket[i]!);
      if (result.length === k) {
        return result;
      }
    }
  }

  return result;
    }
}
