// Module ID: 16423
// Function ID: 16424
// Dependencies: [16366, 16363, 16362, 16424, 16383, 16412, 16397, 16365, 16392]

// Module 16423
import _mod16362 from "module_16362" /* 16362 */;
import _mod16363 from "module_16363" /* 16363 */;
import _mod16365 from "module_16365" /* 16365 */;
import _mod16366 from "module_16366" /* 16366 */;
import _mod16383 from "module_16383" /* 16383 */;
import _mod16412 from "module_16412" /* 16412 */;

let closure_4 = _mod16366([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16383(arg0);
    const length = arguments.length;
    const f = _mod16412.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16365(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16424)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16424)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16362;
        if (tmp12) {
          tmp12 = !tmp10(16392)(tmp2, tmp5, tmp9);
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
