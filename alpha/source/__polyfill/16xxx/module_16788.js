// Module ID: 16788
// Function ID: 16789
// Dependencies: [16731, 16728, 16727, 16789, 16748, 16777, 16762, 16730, 16757]

// Module 16788
import _mod16727 from "module_16727" /* 16727 */;
import _mod16728 from "module_16728" /* 16728 */;
import _mod16730 from "module_16730" /* 16730 */;
import _mod16731 from "module_16731" /* 16731 */;
import _mod16748 from "module_16748" /* 16748 */;
import _mod16777 from "module_16777" /* 16777 */;

let closure_4 = _mod16731([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16748(arg0);
    const length = arguments.length;
    const f = _mod16777.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16730(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16789)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16789)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16727;
        if (tmp12) {
          tmp12 = !tmp10(16757)(tmp2, tmp5, tmp9);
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
