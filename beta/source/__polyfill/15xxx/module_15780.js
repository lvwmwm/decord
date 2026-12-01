// Module ID: 15780
// Function ID: 15781
// Dependencies: [15781, 15794, 15742, 15763]

// Module 15780
import _mod15763 from "module_15763" /* 15763 */;
import _mod15781 from "module_15781" /* 15781 */;
import defineProperty2 from "defineProperty2" /* 15794 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod15781(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod15763(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(15763)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
