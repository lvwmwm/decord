// Module ID: 16787
// Function ID: 16788
// Dependencies: [16730, 16727, 16726, 16788, 16747, 16776, 16761, 16729, 16756]

// Module 16787
import _mod16726 from "module_16726" /* 16726 */;
import _mod16727 from "module_16727" /* 16727 */;
import _mod16729 from "module_16729" /* 16729 */;
import _mod16730 from "module_16730" /* 16730 */;
import _mod16747 from "module_16747" /* 16747 */;
import _mod16776 from "module_16776" /* 16776 */;

let closure_4 = _mod16730([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16747(arg0);
    const length = arguments.length;
    const f = _mod16776.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16729(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16788)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16788)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16726;
        if (tmp12) {
          tmp12 = !tmp10(16756)(tmp2, tmp5, tmp9);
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
