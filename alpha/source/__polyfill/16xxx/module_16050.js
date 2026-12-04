// Module ID: 16050
// Function ID: 16051
// Dependencies: [16051, 16064, 16012, 16033]

// Module 16050
import _mod16033 from "module_16033" /* 16033 */;
import _mod16051 from "module_16051" /* 16051 */;
import defineProperty2 from "defineProperty2" /* 16064 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16051(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16033(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16033)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
