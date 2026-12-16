// Module ID: 16179
// Function ID: 16180
// Dependencies: [16180, 16193, 16141, 16162]

// Module 16179
import _mod16162 from "module_16162" /* 16162 */;
import _mod16180 from "module_16180" /* 16180 */;
import defineProperty2 from "defineProperty2" /* 16193 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16180(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16162(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16162)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
