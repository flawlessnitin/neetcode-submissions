class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let left = 0;
    let right = s.length - 1;

    while (left < right) {

        // Skip non-alphanumeric characters from left
        if (!/[a-zA-Z0-9]/.test(s[left])) {
            left++;
            continue;
        }

        // Skip non-alphanumeric characters from right
        if (!/[a-zA-Z0-9]/.test(s[right])) {
            right--;
            continue;
        }

        // Compare characters (case-insensitive)
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }

        left++;
        right--;
    }

    return true;
    }
}
