// Module ID: 16907
// Function ID: 16908
// Dependencies: [16908, 16921, 16869, 16890]

// Module 16907
import _mod16890 from "module_16890" /* 16890 */;
import _mod16908 from "module_16908" /* 16908 */;
import defineProperty2 from "defineProperty2" /* 16921 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16908(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16890(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16890)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
