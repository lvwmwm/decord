// Module ID: 15982
// Function ID: 15983
// Dependencies: [15983, 15996, 15944, 15965]

// Module 15982
import _mod15965 from "module_15965" /* 15965 */;
import _mod15983 from "module_15983" /* 15983 */;
import defineProperty2 from "defineProperty2" /* 15996 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod15983(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod15965(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(15965)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
