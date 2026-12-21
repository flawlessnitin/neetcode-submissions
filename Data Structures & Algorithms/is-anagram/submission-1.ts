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

  for (const ch of s) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }

  for (const ch of t) {
    const current = counts.get(ch);
    if (!current) {
      return false;
    }
    counts.set(ch, current - 1);
  }

  return true;
    }
}
