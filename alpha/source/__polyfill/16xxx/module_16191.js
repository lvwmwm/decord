// Module ID: 16191
// Function ID: 16192
// Dependencies: [16192, 16205, 16153, 16174]

// Module 16191
import _mod16174 from "module_16174" /* 16174 */;
import _mod16192 from "module_16192" /* 16192 */;
import defineProperty2 from "defineProperty2" /* 16205 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16192(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16174(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16174)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
