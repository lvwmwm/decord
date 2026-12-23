// Module ID: 16753
// Function ID: 16754
// Dependencies: [16754, 16767, 16715, 16736]

// Module 16753
import _mod16736 from "module_16736" /* 16736 */;
import _mod16754 from "module_16754" /* 16754 */;
import defineProperty2 from "defineProperty2" /* 16767 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16754(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16736(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16736)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
