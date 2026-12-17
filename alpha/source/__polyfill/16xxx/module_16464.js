// Module ID: 16464
// Function ID: 16465
// Dependencies: [16407, 16404, 16403, 16465, 16424, 16453, 16438, 16406, 16433]

// Module 16464
import _mod16403 from "module_16403" /* 16403 */;
import _mod16404 from "module_16404" /* 16404 */;
import _mod16406 from "module_16406" /* 16406 */;
import _mod16407 from "module_16407" /* 16407 */;
import _mod16424 from "module_16424" /* 16424 */;
import _mod16453 from "module_16453" /* 16453 */;

let closure_4 = _mod16407([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16424(arg0);
    const length = arguments.length;
    const f = _mod16453.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16406(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16465)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16465)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16403;
        if (tmp12) {
          tmp12 = !tmp10(16433)(tmp2, tmp5, tmp9);
        }
        if (!tmp12) {
          tmp[tmp9] = tmp5[tmp9];
        }
      }
    }
    return tmp;
  };
}

export default assign;
