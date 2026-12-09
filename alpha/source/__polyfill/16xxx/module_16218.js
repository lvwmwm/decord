// Module ID: 16218
// Function ID: 16219
// Dependencies: [16219, 16232, 16180, 16201]

// Module 16218
import _mod16201 from "module_16201" /* 16201 */;
import _mod16219 from "module_16219" /* 16219 */;
import defineProperty2 from "defineProperty2" /* 16232 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16219(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16201(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16201)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
