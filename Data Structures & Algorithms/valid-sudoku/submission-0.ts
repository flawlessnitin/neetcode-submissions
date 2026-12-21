class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {

        // 1. Validate rows
        for (let row = 0; row < 9; row++) {
            const st = new Set<string>();

            for (let col = 0; col < 9; col++) {
                const value = board[row][col];

                if (value === ".") continue;

                if (st.has(value)) return false;

                st.add(value);
            }
        }

        // 2. Validate columns
        for (let col = 0; col < 9; col++) {
            const st = new Set<string>();

            for (let row = 0; row < 9; row++) {
                const value = board[row][col];

                if (value === ".") continue;

                if (st.has(value)) return false;

                st.add(value);
            }
        }

        // 3. Validate 3x3 sub-boxes
        for (let sr = 0; sr < 9; sr += 3) {
            for (let sc = 0; sc < 9; sc += 3) {
                const st = new Set<string>();

                for (let row = sr; row < sr + 3; row++) {
                    for (let col = sc; col < sc + 3; col++) {
                        const value = board[row][col];

                        if (value === ".") continue;

                        if (st.has(value)) return false;

                        st.add(value);
                    }
                }
            }
        }

        return true;
    }
}