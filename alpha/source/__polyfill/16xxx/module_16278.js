// Module ID: 16278
// Function ID: 16279
// Dependencies: [16279, 16292, 16240, 16261]

// Module 16278
import _mod16261 from "module_16261" /* 16261 */;
import _mod16279 from "module_16279" /* 16279 */;
import defineProperty2 from "defineProperty2" /* 16292 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16279(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16261(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16261)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
