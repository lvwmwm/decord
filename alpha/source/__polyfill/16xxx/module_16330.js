// Module ID: 16330
// Function ID: 16331
// Dependencies: [16273, 16270, 16269, 16331, 16290, 16319, 16304, 16272, 16299]

// Module 16330
import _mod16269 from "module_16269" /* 16269 */;
import _mod16270 from "module_16270" /* 16270 */;
import _mod16272 from "module_16272" /* 16272 */;
import _mod16273 from "module_16273" /* 16273 */;
import _mod16290 from "module_16290" /* 16290 */;
import _mod16319 from "module_16319" /* 16319 */;

let closure_4 = _mod16273([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16290(arg0);
    const length = arguments.length;
    const f = _mod16319.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16272(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16331)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16331)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16269;
        if (tmp12) {
          tmp12 = !tmp10(16299)(tmp2, tmp5, tmp9);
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
