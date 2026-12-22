/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const map = new Map();
    for(let i = 0; i < s.length;i++)
    {
       
        map.set(s[i],(map.get(s[i])||0)+1);
    }
    if(map.size <= k)
    return 0;
    const ascMap = new Map([...map].sort((a, b) => a[1] - b[1]));
    let ans = 0;
    for([key,value] of ascMap)
    {
        ans+=value
        ascMap.delete(key);
        if(ascMap.size == k)
        return ans;
    }
    
};