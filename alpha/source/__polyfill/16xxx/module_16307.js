// Module ID: 16307
// Function ID: 16308
// Dependencies: [16308, 16321, 16269, 16290]

// Module 16307
import _mod16290 from "module_16290" /* 16290 */;
import _mod16308 from "module_16308" /* 16308 */;
import defineProperty2 from "defineProperty2" /* 16321 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16308(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16290(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16290)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
