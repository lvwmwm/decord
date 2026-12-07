// Module ID: 16202
// Function ID: 16203
// Dependencies: [16145, 16142, 16141, 16203, 16162, 16191, 16176, 16144, 16171]

// Module 16202
import _mod16141 from "module_16141" /* 16141 */;
import _mod16142 from "module_16142" /* 16142 */;
import _mod16144 from "module_16144" /* 16144 */;
import _mod16145 from "module_16145" /* 16145 */;
import _mod16162 from "module_16162" /* 16162 */;
import _mod16191 from "module_16191" /* 16191 */;

let closure_4 = _mod16145([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16162(arg0);
    const length = arguments.length;
    const f = _mod16191.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16144(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16203)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16203)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16141;
        if (tmp12) {
          tmp12 = !tmp10(16171)(tmp2, tmp5, tmp9);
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
