// Module ID: 16823
// Function ID: 16824
// Dependencies: [16824, 16837, 16785, 16806]

// Module 16823
import _mod16806 from "module_16806" /* 16806 */;
import _mod16824 from "module_16824" /* 16824 */;
import defineProperty2 from "defineProperty2" /* 16837 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16824(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16806(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16806)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
