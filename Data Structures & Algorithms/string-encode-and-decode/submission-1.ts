class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let encodedString = "";
        for(let i = 0; i < strs.length; i++) {
            let currentString = strs[i]!;
            encodedString += currentString.length + "#" + currentString;
        }
        return encodedString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        console.log("Decoding string:", str);
        const decodedStrings: string[] = [];
        let i = 0;
        while(i < str.length) {
            // 1. Identify the length
            let lengthStr = "";
            while(str[i] !== "#") {
            lengthStr += str[i];
            i++;
            }
            const length = Number(lengthStr);
            // 2. # ke baad ki starting position identify karo
            i++;

            // 3. Word extract karo
            const word = str.slice(i, i+length);
            decodedStrings.push(word);

            i += length;

        }
        // 4. Result print karo
        return decodedStrings;
    }
}
