// Module ID: 16122
// Function ID: 16123
// Dependencies: [16123, 16136, 16084, 16105]

// Module 16122
import _mod16105 from "module_16105" /* 16105 */;
import _mod16123 from "module_16123" /* 16123 */;
import defineProperty2 from "defineProperty2" /* 16136 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16123(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16105(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16105)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
