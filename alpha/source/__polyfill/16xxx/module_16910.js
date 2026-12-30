// Module ID: 16910
// Function ID: 16911
// Dependencies: [16853, 16850, 16849, 16911, 16870, 16899, 16884, 16852, 16879]

// Module 16910
import _mod16849 from "module_16849" /* 16849 */;
import _mod16850 from "module_16850" /* 16850 */;
import _mod16852 from "module_16852" /* 16852 */;
import _mod16853 from "module_16853" /* 16853 */;
import _mod16870 from "module_16870" /* 16870 */;
import _mod16899 from "module_16899" /* 16899 */;

let closure_4 = _mod16853([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16870(arg0);
    const length = arguments.length;
    const f = _mod16899.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16852(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16911)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16911)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16849;
        if (tmp12) {
          tmp12 = !tmp10(16879)(tmp2, tmp5, tmp9);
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
