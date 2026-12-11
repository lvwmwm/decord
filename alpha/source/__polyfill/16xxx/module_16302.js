// Module ID: 16302
// Function ID: 16303
// Dependencies: [16245, 16242, 16241, 16303, 16262, 16291, 16276, 16244, 16271]

// Module 16302
import _mod16241 from "module_16241" /* 16241 */;
import _mod16242 from "module_16242" /* 16242 */;
import _mod16244 from "module_16244" /* 16244 */;
import _mod16245 from "module_16245" /* 16245 */;
import _mod16262 from "module_16262" /* 16262 */;
import _mod16291 from "module_16291" /* 16291 */;

let closure_4 = _mod16245([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16262(arg0);
    const length = arguments.length;
    const f = _mod16291.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16244(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16303)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16303)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16241;
        if (tmp12) {
          tmp12 = !tmp10(16271)(tmp2, tmp5, tmp9);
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
