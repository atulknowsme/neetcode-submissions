class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const hashMap = {};
        for (const ele of nums) {
            if (!Object.hasOwn(hashMap, ele)) {
                hashMap[ele] = 1;
            } else {
                hashMap[ele] += 1;
            }
        }

        const buckets = Array.from({ length: nums.length + 1 }, () => []);
        for (const [num, freq] of Object.entries(hashMap)) {
            buckets[freq].push(Number(num));
        }

        const res = [];
        for (let i = buckets.length - 1; i > 0; i--) {
            for (const num of buckets[i]) {
                res.push(num);
                if (res.length === k) {
                    return res;
                }
            }
        }

        return res;
    }
}