class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const hashMap = {};
        const res = [];
        if(nums.length === k) return nums;
        for(let ele of nums){
            if(!Object.hasOwn(hashMap,ele)) hashMap[ele] = 1;
            else hashMap[ele] +=1
        }

        const sortedHashMap = Object.entries(hashMap).sort(([, a], [, b]) => b - a)
        for(let ele of sortedHashMap){
            res.push(ele[0])
            if(k===res.length) return res;
        }
        return res;
    }
}
