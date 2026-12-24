// Module ID: 16763
// Function ID: 16764
// Dependencies: [16764, 16777, 16725, 16746]

// Module 16763
import _mod16746 from "module_16746" /* 16746 */;
import _mod16764 from "module_16764" /* 16764 */;
import defineProperty2 from "defineProperty2" /* 16777 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16764(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16746(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16746)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
