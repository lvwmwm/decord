// Module ID: 16399
// Function ID: 16400
// Dependencies: [16400, 16413, 16361, 16382]

// Module 16399
import _mod16382 from "module_16382" /* 16382 */;
import _mod16400 from "module_16400" /* 16400 */;
import defineProperty2 from "defineProperty2" /* 16413 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16400(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16382(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16382)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
