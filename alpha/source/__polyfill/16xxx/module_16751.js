// Module ID: 16751
// Function ID: 16752
// Dependencies: [16752, 16765, 16713, 16734]

// Module 16751
import _mod16734 from "module_16734" /* 16734 */;
import _mod16752 from "module_16752" /* 16752 */;
import defineProperty2 from "defineProperty2" /* 16765 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16752(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16734(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16734)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
