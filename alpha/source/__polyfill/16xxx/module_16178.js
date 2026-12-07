// Module ID: 16178
// Function ID: 16179
// Dependencies: [16179, 16192, 16140, 16161]

// Module 16178
import _mod16161 from "module_16161" /* 16161 */;
import _mod16179 from "module_16179" /* 16179 */;
import defineProperty2 from "defineProperty2" /* 16192 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16179(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16161(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16161)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
