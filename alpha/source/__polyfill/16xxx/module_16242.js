// Module ID: 16242
// Function ID: 16243
// Dependencies: [16185, 16182, 16181, 16243, 16202, 16231, 16216, 16184, 16211]

// Module 16242
import _mod16181 from "module_16181" /* 16181 */;
import _mod16182 from "module_16182" /* 16182 */;
import _mod16184 from "module_16184" /* 16184 */;
import _mod16185 from "module_16185" /* 16185 */;
import _mod16202 from "module_16202" /* 16202 */;
import _mod16231 from "module_16231" /* 16231 */;

let closure_4 = _mod16185([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16202(arg0);
    const length = arguments.length;
    const f = _mod16231.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16184(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16243)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16243)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16181;
        if (tmp12) {
          tmp12 = !tmp10(16211)(tmp2, tmp5, tmp9);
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
