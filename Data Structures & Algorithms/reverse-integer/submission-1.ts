class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    reverse(x: number): number {
        let output = 0;

    const INT_MAX = 2147483647;
    const INT_MIN = -2147483648;

    while (x !== 0) {
        let digit = x % 10;

        if (
            output > Math.trunc(INT_MAX / 10) ||
            (output === Math.trunc(INT_MAX / 10) && digit > 7) ||
            output < Math.trunc(INT_MIN / 10) ||
            (output === Math.trunc(INT_MIN / 10) && digit < -8)
        ) {
            return 0;
        }

        output = output * 10 + digit;
        x = Math.trunc(x / 10);
    }

    return output;
    }
}
