class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    checkEatingSpeed(piles: number[], speed: number): number {
        let totalHours = 0;
        for (const pile of piles) {
            totalHours += Math.ceil(pile / speed);
        }
        return totalHours;
    }

    minEatingSpeed(piles: number[], h: number): number {
        if (piles.length === 0) return 0;

        let start = 1;
        let end = Math.max(...piles);
        let ans = end;

        while (start <= end) {
            const mid = Math.floor(start + (end - start) / 2);
            const totalEatingTime = this.checkEatingSpeed(piles, mid);

            if (totalEatingTime <= h) {
                ans = mid;       // Yeh speed valid hai, save kar lo
                end = mid - 1;   // Aur chhoti speed try karo
            } else {
                start = mid + 1; // Bahut slow hai, speed badhao
            }
        }

        return ans;
    }
}