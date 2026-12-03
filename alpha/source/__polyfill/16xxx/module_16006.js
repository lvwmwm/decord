// Module ID: 16006
// Function ID: 16007
// Dependencies: [15949, 15946, 15945, 16007, 15966, 15995, 15980, 15948, 15975]

// Module 16006
import _mod15945 from "module_15945" /* 15945 */;
import _mod15946 from "module_15946" /* 15946 */;
import _mod15948 from "module_15948" /* 15948 */;
import _mod15949 from "module_15949" /* 15949 */;
import _mod15966 from "module_15966" /* 15966 */;
import _mod15995 from "module_15995" /* 15995 */;

let closure_4 = _mod15949([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod15966(arg0);
    const length = arguments.length;
    const f = _mod15995.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod15948(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16007)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16007)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod15945;
        if (tmp12) {
          tmp12 = !tmp10(15975)(tmp2, tmp5, tmp9);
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
