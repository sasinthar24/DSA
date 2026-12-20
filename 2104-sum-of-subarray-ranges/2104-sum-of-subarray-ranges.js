/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
    let ans = 0;
    for(let i = 0; i < nums.length;i++)
    {

        let min = Infinity;
        let max = -Infinity;
        for(let j = i;j < nums.length;j++)
        {
            min = Math.min(nums[j],min);
            max = Math.max(nums[j],max);
            ans+=max - min;
        }
    }
    return ans;
};