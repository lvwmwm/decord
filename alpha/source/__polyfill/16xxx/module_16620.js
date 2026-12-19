// Module ID: 16620
// Function ID: 16621
// Dependencies: [16621, 16634, 16582, 16603]

// Module 16620
import _mod16603 from "module_16603" /* 16603 */;
import _mod16621 from "module_16621" /* 16621 */;
import defineProperty2 from "defineProperty2" /* 16634 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16621(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16603(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16603)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
