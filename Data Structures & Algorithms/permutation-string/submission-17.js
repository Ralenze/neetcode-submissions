class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {

        let lInd = 0;
        let ctr = 0;
        let valuesMap= new Map();
        for (let i in s1){
            valuesMap.set(s1[i], (valuesMap.get(s1[i]) || 0) + 1)
            ctr++;
        }

        let rInd = lInd;
        while (rInd< s2.length){
            // current character not in s1,
            // need to move forward
            if (!valuesMap.has(s2[rInd])){
                while(lInd <= rInd){
                    if (valuesMap.has(s2[lInd])){
                        valuesMap.set(s2[lInd],valuesMap.get(s2[lInd])+1)
                    }
                    lInd++;
                }
                lInd = rInd+1;
                rInd = lInd;
                continue;
            }

            let val = s2[rInd];
            console.log("test - index,val: " + lInd+ " " + rInd + valuesMap.get(s2[rInd]))
            if (valuesMap.get(s2[rInd]) > 0 ){
                
                valuesMap.set(s2[rInd],valuesMap.get(s2[rInd])-1)
                rInd++;
                console.log(rInd + " " + lInd)
                if ((rInd-lInd) == ctr){
                    return true;
                }
            }
            else {

                while(lInd < rInd){
                    valuesMap.set(s2[lInd], valuesMap.get(s2[lInd])+1)
                    console.log(lInd + " " + valuesMap.get(s2[lInd]) + s2[lInd] + s2[rInd] )
                    if (s2[lInd] == s2[rInd]){
                        lInd++;

                        break;
                    }
                                        lInd++;

                }
            }
        }
        return false;
    }
}
