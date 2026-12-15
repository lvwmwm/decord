// Module ID: 16334
// Function ID: 16335
// Dependencies: [16277, 16274, 16273, 16335, 16294, 16323, 16308, 16276, 16303]

// Module 16334
import _mod16273 from "module_16273" /* 16273 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16276 from "module_16276" /* 16276 */;
import _mod16277 from "module_16277" /* 16277 */;
import _mod16294 from "module_16294" /* 16294 */;
import _mod16323 from "module_16323" /* 16323 */;

let closure_4 = _mod16277([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16294(arg0);
    const length = arguments.length;
    const f = _mod16323.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16276(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16335)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16335)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16273;
        if (tmp12) {
          tmp12 = !tmp10(16303)(tmp2, tmp5, tmp9);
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
