// Module ID: 16764
// Function ID: 16765
// Dependencies: [16765, 16778, 16726, 16747]

// Module 16764
import _mod16747 from "module_16747" /* 16747 */;
import _mod16765 from "module_16765" /* 16765 */;
import defineProperty2 from "defineProperty2" /* 16778 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16765(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16747(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16747)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
