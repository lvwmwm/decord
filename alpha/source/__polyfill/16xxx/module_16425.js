// Module ID: 16425
// Function ID: 16426
// Dependencies: [16368, 16365, 16364, 16426, 16385, 16414, 16399, 16367, 16394]

// Module 16425
import _mod16364 from "module_16364" /* 16364 */;
import _mod16365 from "module_16365" /* 16365 */;
import _mod16367 from "module_16367" /* 16367 */;
import _mod16368 from "module_16368" /* 16368 */;
import _mod16385 from "module_16385" /* 16385 */;
import _mod16414 from "module_16414" /* 16414 */;

let closure_4 = _mod16368([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16385(arg0);
    const length = arguments.length;
    const f = _mod16414.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16367(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16426)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16426)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16364;
        if (tmp12) {
          tmp12 = !tmp10(16394)(tmp2, tmp5, tmp9);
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
