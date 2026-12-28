// Module ID: 16772
// Function ID: 16773
// Dependencies: [16773, 16786, 16734, 16755]

// Module 16772
import _mod16755 from "module_16755" /* 16755 */;
import _mod16773 from "module_16773" /* 16773 */;
import defineProperty2 from "defineProperty2" /* 16786 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16773(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16755(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16755)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
