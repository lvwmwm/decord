// Module ID: 16796
// Function ID: 16797
// Dependencies: [16739, 16736, 16735, 16797, 16756, 16785, 16770, 16738, 16765]

// Module 16796
import _mod16735 from "module_16735" /* 16735 */;
import _mod16736 from "module_16736" /* 16736 */;
import _mod16738 from "module_16738" /* 16738 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16756 from "module_16756" /* 16756 */;
import _mod16785 from "module_16785" /* 16785 */;

let closure_4 = _mod16739([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16756(arg0);
    const length = arguments.length;
    const f = _mod16785.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16738(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16797)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16797)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16735;
        if (tmp12) {
          tmp12 = !tmp10(16765)(tmp2, tmp5, tmp9);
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
