class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        // 1. Ek table (Map) banao:
        //    Left side (Key)   = word ke letters A-Z order me (jaise "aet")
        //    Right side (Value) = un words ki list jo isse bante hain (jaise ["eat", "tea"])
        const groups = new Map<string, string[]>();

        // 2. Array ke har word ko ek-ek karke dekho
        for (let i = 0; i < strs.length; i++) {
            const word = strs[i]!;

            // Word ke letters ko alag-alag karo, A-Z sort karo, aur wapas jodo
            // Example: "eat" -> ["e", "a", "t"] -> ["a", "e", "t"] -> "aet"
            const letters = word.split("");
            letters.sort();
            const sortedWord = letters.join("");

            // Check karo ki kya yeh sortedWord table me pehle se hai
            if (groups.has(sortedWord)) {
            // Agar pehle se hai, toh uski list nikalo aur naya word usme daal do
            const list = groups.get(sortedWord)!;
            list.push(word);
            } else {
            // Agar pehli baar aaya hai, toh is word ki ek nayi list bana kar table me rakh do
            groups.set(sortedWord, [word]);
            }
        }

        // 3. Table me jitni bhi lists bani hain, unhe ek final array me daal kar return karo
        const result: string[][] = [];
        for (const list of groups.values()) {
            result.push(list);
        }

        return result;
    }
}
