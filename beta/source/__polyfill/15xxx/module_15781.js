// Module ID: 15781
// Function ID: 15782
// Dependencies: [15782, 15795, 15743, 15764]

// Module 15781
import _mod15764 from "module_15764" /* 15764 */;
import _mod15782 from "module_15782" /* 15782 */;
import defineProperty2 from "defineProperty2" /* 15795 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod15782(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod15764(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(15764)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
