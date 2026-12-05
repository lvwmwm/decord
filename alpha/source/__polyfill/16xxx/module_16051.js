// Module ID: 16051
// Function ID: 16052
// Dependencies: [16052, 16065, 16013, 16034]

// Module 16051
import _mod16034 from "module_16034" /* 16034 */;
import _mod16052 from "module_16052" /* 16052 */;
import defineProperty2 from "defineProperty2" /* 16065 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16052(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16034(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16034)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
