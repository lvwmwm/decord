// Module ID: 16401
// Function ID: 16402
// Dependencies: [16402, 16415, 16363, 16384]

// Module 16401
import _mod16384 from "module_16384" /* 16384 */;
import _mod16402 from "module_16402" /* 16402 */;
import defineProperty2 from "defineProperty2" /* 16415 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16402(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16384(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16384)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
