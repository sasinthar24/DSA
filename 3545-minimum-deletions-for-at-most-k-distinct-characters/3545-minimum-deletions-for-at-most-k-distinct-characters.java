class Solution {
    public int minDeletion(String s, int k) {
        Map<Character,Integer> map = new HashMap<>();
        for(char ch:s.toCharArray())
        {
            map.put(ch,map.getOrDefault(ch,0)+1);
        }

        int [] frequencies = new int[map.size()];
        int i = 0;
        for(int freq:map.values())
        {
            frequencies[i] = freq;
            i++; 
        }
        Arrays.sort(frequencies);
        int ans = 0;
        int deleteCount = map.size()-k;
        for(i = 0; i < deleteCount;i++)
        {
            ans+= frequencies[i];
        }
        return ans;
    }
}