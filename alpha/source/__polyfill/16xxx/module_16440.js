// Module ID: 16440
// Function ID: 16441
// Dependencies: [16441, 16454, 16402, 16423]

// Module 16440
import _mod16423 from "module_16423" /* 16423 */;
import _mod16441 from "module_16441" /* 16441 */;
import defineProperty2 from "defineProperty2" /* 16454 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16441(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16423(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16423)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
