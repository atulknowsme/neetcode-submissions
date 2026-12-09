class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // const sortedStr1 = s.split('').sort();
        // const sortedStr2 = t.split('').sort();
        // return JSON.stringify(sortedStr1) === JSON.stringify(sortedStr2)
        if(s.length !== t.length) return false;
        const stack = {}
        for(let i = 0; i<s.length;i++){
            let s1 = s[i]
            if(!stack[s1]) stack[s1] = s1.charCodeAt();
            else stack[s1] += s1.charCodeAt();
        }
        for(let i = 0; i<t.length;i++){
            let s1 = t[i]
            if(stack[s1]) stack[s1] -= s1.charCodeAt();
            if(!stack[s1]) delete stack[s1]
        }

        return Object.keys(stack).length === 0;

    }
}
