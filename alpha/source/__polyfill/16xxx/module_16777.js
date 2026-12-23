// Module ID: 16777
// Function ID: 16778
// Dependencies: [16720, 16717, 16716, 16778, 16737, 16766, 16751, 16719, 16746]

// Module 16777
import _mod16716 from "module_16716" /* 16716 */;
import _mod16717 from "module_16717" /* 16717 */;
import _mod16719 from "module_16719" /* 16719 */;
import _mod16720 from "module_16720" /* 16720 */;
import _mod16737 from "module_16737" /* 16737 */;
import _mod16766 from "module_16766" /* 16766 */;

let closure_4 = _mod16720([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16737(arg0);
    const length = arguments.length;
    const f = _mod16766.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16719(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16778)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16778)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16716;
        if (tmp12) {
          tmp12 = !tmp10(16746)(tmp2, tmp5, tmp9);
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
