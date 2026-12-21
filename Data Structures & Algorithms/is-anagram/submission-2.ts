class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }

        const counts = new Map<string, number>();

        // Step 1: Count how many times each letter appears in s
        for (const ch of s) {
            const existingCount = counts.get(ch);
            if (existingCount === undefined) {
            counts.set(ch, 1);
            } else {
            counts.set(ch, existingCount + 1);
            }
        }

        // Step 2: Match each letter of t against the counts from s
        for (const ch of t) {
            const existingCount = counts.get(ch);
            if (existingCount === undefined || existingCount === 0) {
            return false;
            }
            counts.set(ch, existingCount - 1);
        }

        return true;
    }
}
