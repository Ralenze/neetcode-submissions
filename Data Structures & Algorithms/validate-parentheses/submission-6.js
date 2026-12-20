class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let stack = []
        for ( let i in s){
            let val = s[i]
            if (val == "(" || val == "{" || val == "["){
                stack.push(val);
            }
            else {
                if (val == ")"){
                    if (stack[stack.length-1] == "("){
                        stack.pop();
                    }
                    else {
                        return false;
                    }
                }
                else if (val == "}"){
                    if (stack[stack.length-1] == "{"){
                        stack.pop();
                    }
                    else return false
                }
                else if (val == "]"){
                    if (stack[stack.length-1] == "["){
                        stack.pop();
                    }
                    else return false;
                }                                
            }
        }
        console.log(stack)
        return stack.length > 0? false : true
    }
}
