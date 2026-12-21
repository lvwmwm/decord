// Module ID: 16628
// Function ID: 16629
// Dependencies: [16629, 16642, 16590, 16611]

// Module 16628
import _mod16611 from "module_16611" /* 16611 */;
import _mod16629 from "module_16629" /* 16629 */;
import defineProperty2 from "defineProperty2" /* 16642 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16629(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16611(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16611)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
