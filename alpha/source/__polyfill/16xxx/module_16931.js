// Module ID: 16931
// Function ID: 16932
// Dependencies: [16874, 16871, 16870, 16932, 16891, 16920, 16905, 16873, 16900]

// Module 16931
import _mod16870 from "module_16870" /* 16870 */;
import _mod16871 from "module_16871" /* 16871 */;
import _mod16873 from "module_16873" /* 16873 */;
import _mod16874 from "module_16874" /* 16874 */;
import _mod16891 from "module_16891" /* 16891 */;
import _mod16920 from "module_16920" /* 16920 */;

let closure_4 = _mod16874([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16891(arg0);
    const length = arguments.length;
    const f = _mod16920.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16873(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16932)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16932)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16870;
        if (tmp12) {
          tmp12 = !tmp10(16900)(tmp2, tmp5, tmp9);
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
