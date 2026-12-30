// Module ID: 16886
// Function ID: 16887
// Dependencies: [16887, 16900, 16848, 16869]

// Module 16886
import _mod16869 from "module_16869" /* 16869 */;
import _mod16887 from "module_16887" /* 16887 */;
import defineProperty2 from "defineProperty2" /* 16900 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16887(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16869(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16869)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
