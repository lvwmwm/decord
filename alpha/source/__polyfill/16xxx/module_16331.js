// Module ID: 16331
// Function ID: 16332
// Dependencies: [16274, 16271, 16270, 16332, 16291, 16320, 16305, 16273, 16300]

// Module 16331
import _mod16270 from "module_16270" /* 16270 */;
import _mod16271 from "module_16271" /* 16271 */;
import _mod16273 from "module_16273" /* 16273 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16291 from "module_16291" /* 16291 */;
import _mod16320 from "module_16320" /* 16320 */;

let closure_4 = _mod16274([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16291(arg0);
    const length = arguments.length;
    const f = _mod16320.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16273(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16332)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16332)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16270;
        if (tmp12) {
          tmp12 = !tmp10(16300)(tmp2, tmp5, tmp9);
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
