// Module ID: 16215
// Function ID: 16216
// Dependencies: [16158, 16155, 16154, 16216, 16175, 16204, 16189, 16157, 16184]

// Module 16215
import _mod16154 from "module_16154" /* 16154 */;
import _mod16155 from "module_16155" /* 16155 */;
import _mod16157 from "module_16157" /* 16157 */;
import _mod16158 from "module_16158" /* 16158 */;
import _mod16175 from "module_16175" /* 16175 */;
import _mod16204 from "module_16204" /* 16204 */;

let closure_4 = _mod16158([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16175(arg0);
    const length = arguments.length;
    const f = _mod16204.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16157(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16216)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16216)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16154;
        if (tmp12) {
          tmp12 = !tmp10(16184)(tmp2, tmp5, tmp9);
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
