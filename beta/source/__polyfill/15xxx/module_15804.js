// Module ID: 15804
// Function ID: 15805
// Dependencies: [15747, 15744, 15743, 15805, 15764, 15793, 15778, 15746, 15773]

// Module 15804
import _mod15743 from "module_15743" /* 15743 */;
import _mod15744 from "module_15744" /* 15744 */;
import _mod15746 from "module_15746" /* 15746 */;
import _mod15747 from "module_15747" /* 15747 */;
import _mod15764 from "module_15764" /* 15764 */;
import _mod15793 from "module_15793" /* 15793 */;

let closure_4 = _mod15747([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod15764(arg0);
    const length = arguments.length;
    const f = _mod15793.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod15746(arguments[num]);
      if (f) {
        let tmp8 = tmp3(15805)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(15805)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod15743;
        if (tmp12) {
          tmp12 = !tmp10(15773)(tmp2, tmp5, tmp9);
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
