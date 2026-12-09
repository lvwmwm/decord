// Module ID: 15838
// Function ID: 15839
// Dependencies: [15839, 15852, 15800, 15821]

// Module 15838
import _mod15821 from "module_15821" /* 15821 */;
import _mod15839 from "module_15839" /* 15839 */;
import defineProperty2 from "defineProperty2" /* 15852 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod15839(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod15821(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(15821)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
