class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const stack={}
        for(let i=0; i<nums.length;i++){
            let difference = target - nums[i];
            // if(stack[difference] === i) continue;
            if(Object.hasOwn(stack, difference)){
                return [stack[difference],i]
            } 
            stack[nums[i]] = i;
        }
        return [];
    }
}
