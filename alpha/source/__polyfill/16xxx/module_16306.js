// Module ID: 16306
// Function ID: 16307
// Dependencies: [16307, 16320, 16268, 16289]

// Module 16306
import _mod16289 from "module_16289" /* 16289 */;
import _mod16307 from "module_16307" /* 16307 */;
import defineProperty2 from "defineProperty2" /* 16320 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16307(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16289(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16289)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
