// Module ID: 16623
// Function ID: 16624
// Dependencies: [16624, 16637, 16585, 16606]

// Module 16623
import _mod16606 from "module_16606" /* 16606 */;
import _mod16624 from "module_16624" /* 16624 */;
import defineProperty2 from "defineProperty2" /* 16637 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16624(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16606(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16606)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
