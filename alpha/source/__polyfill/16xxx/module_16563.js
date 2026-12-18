// Module ID: 16563
// Function ID: 16564
// Dependencies: [16564, 16577, 16525, 16546]

// Module 16563
import _mod16546 from "module_16546" /* 16546 */;
import _mod16564 from "module_16564" /* 16564 */;
import defineProperty2 from "defineProperty2" /* 16577 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16564(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16546(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16546)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
