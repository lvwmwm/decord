// Module ID: 16310
// Function ID: 16311
// Dependencies: [16311, 16324, 16272, 16293]

// Module 16310
import _mod16293 from "module_16293" /* 16293 */;
import _mod16311 from "module_16311" /* 16311 */;
import defineProperty2 from "defineProperty2" /* 16324 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16311(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16293(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16293)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
