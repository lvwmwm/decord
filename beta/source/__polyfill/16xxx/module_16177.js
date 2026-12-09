// Module ID: 16177
// Function ID: 16178
// Dependencies: [16178, 16191, 16139, 16160]

// Module 16177
import _mod16160 from "module_16160" /* 16160 */;
import _mod16178 from "module_16178" /* 16178 */;
import defineProperty2 from "defineProperty2" /* 16191 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16178(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16160(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16160)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
