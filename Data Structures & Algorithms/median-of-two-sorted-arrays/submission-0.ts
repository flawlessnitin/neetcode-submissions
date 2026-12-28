class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1: number[], nums2: number[]): number {
        let m: number = nums1.length;
        let n: number = nums2.length;

        let temp: number[] = [];

        let i: number = 0;
        let j: number = 0;

        let k: number = 0;

        while(i < m && j < n) {
            if(nums1[i] < nums2[j]) {
                temp[k++] = nums1[i++];
            } else {
                temp[k++] = nums2[j++];
            }
        }

        while(i < m) {
            temp[k++] = nums1[i++];
        }
        while(j < n) {
            temp[k++] = nums2[j++];
        }

        let size: number = m + n;
        let mid = Math.floor(size/2)
        if(size % 2 == 1) {
            return temp[mid];
        }

        return (temp[mid] + temp[(mid) - 1])/2.0;

    }
}
