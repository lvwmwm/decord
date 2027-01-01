// Module ID: 16945
// Function ID: 16946
// Dependencies: [16888, 16885, 16884, 16946, 16905, 16934, 16919, 16887, 16914]

// Module 16945
import _mod16884 from "module_16884" /* 16884 */;
import _mod16885 from "module_16885" /* 16885 */;
import _mod16887 from "module_16887" /* 16887 */;
import _mod16888 from "module_16888" /* 16888 */;
import _mod16905 from "module_16905" /* 16905 */;
import _mod16934 from "module_16934" /* 16934 */;

let closure_4 = _mod16888([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16905(arg0);
    const length = arguments.length;
    const f = _mod16934.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16887(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16946)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16946)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16884;
        if (tmp12) {
          tmp12 = !tmp10(16914)(tmp2, tmp5, tmp9);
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
