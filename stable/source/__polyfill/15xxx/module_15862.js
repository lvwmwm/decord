// Module ID: 15862
// Function ID: 15863
// Dependencies: [15805, 15802, 15801, 15863, 15822, 15851, 15836, 15804, 15831]

// Module 15862
import _mod15801 from "module_15801" /* 15801 */;
import _mod15802 from "module_15802" /* 15802 */;
import _mod15804 from "module_15804" /* 15804 */;
import _mod15805 from "module_15805" /* 15805 */;
import _mod15822 from "module_15822" /* 15822 */;
import _mod15851 from "module_15851" /* 15851 */;

let closure_4 = _mod15805([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod15822(arg0);
    const length = arguments.length;
    const f = _mod15851.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod15804(arguments[num]);
      if (f) {
        let tmp8 = tmp3(15863)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(15863)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod15801;
        if (tmp12) {
          tmp12 = !tmp10(15831)(tmp2, tmp5, tmp9);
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
