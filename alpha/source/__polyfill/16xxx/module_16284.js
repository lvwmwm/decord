// Module ID: 16284
// Function ID: 16285
// Dependencies: [16227, 16224, 16223, 16285, 16244, 16273, 16258, 16226, 16253]

// Module 16284
import _mod16223 from "module_16223" /* 16223 */;
import _mod16224 from "module_16224" /* 16224 */;
import _mod16226 from "module_16226" /* 16226 */;
import _mod16227 from "module_16227" /* 16227 */;
import _mod16244 from "module_16244" /* 16244 */;
import _mod16273 from "module_16273" /* 16273 */;

let closure_4 = _mod16227([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16244(arg0);
    const length = arguments.length;
    const f = _mod16273.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16226(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16285)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16285)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16223;
        if (tmp12) {
          tmp12 = !tmp10(16253)(tmp2, tmp5, tmp9);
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
