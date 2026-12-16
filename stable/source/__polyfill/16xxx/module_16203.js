// Module ID: 16203
// Function ID: 16204
// Dependencies: [16146, 16143, 16142, 16204, 16163, 16192, 16177, 16145, 16172]

// Module 16203
import _mod16142 from "module_16142" /* 16142 */;
import _mod16143 from "module_16143" /* 16143 */;
import _mod16145 from "module_16145" /* 16145 */;
import _mod16146 from "module_16146" /* 16146 */;
import _mod16163 from "module_16163" /* 16163 */;
import _mod16192 from "module_16192" /* 16192 */;

let closure_4 = _mod16146([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16163(arg0);
    const length = arguments.length;
    const f = _mod16192.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16145(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16204)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16204)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16142;
        if (tmp12) {
          tmp12 = !tmp10(16172)(tmp2, tmp5, tmp9);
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
