// Module ID: 16260
// Function ID: 16261
// Dependencies: [16261, 16274, 16222, 16243]

// Module 16260
import _mod16243 from "module_16243" /* 16243 */;
import _mod16261 from "module_16261" /* 16261 */;
import defineProperty2 from "defineProperty2" /* 16274 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16261(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16243(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16243)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
