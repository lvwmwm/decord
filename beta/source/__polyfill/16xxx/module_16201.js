// Module ID: 16201
// Function ID: 16202
// Dependencies: [16144, 16141, 16140, 16202, 16161, 16190, 16175, 16143, 16170]

// Module 16201
import _mod16140 from "module_16140" /* 16140 */;
import _mod16141 from "module_16141" /* 16141 */;
import _mod16143 from "module_16143" /* 16143 */;
import _mod16144 from "module_16144" /* 16144 */;
import _mod16161 from "module_16161" /* 16161 */;
import _mod16190 from "module_16190" /* 16190 */;

let closure_4 = _mod16144([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16161(arg0);
    const length = arguments.length;
    const f = _mod16190.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16143(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16202)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16202)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16140;
        if (tmp12) {
          tmp12 = !tmp10(16170)(tmp2, tmp5, tmp9);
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
