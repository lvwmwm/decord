// Module ID: 15805
// Function ID: 15806
// Dependencies: [15748, 15745, 15744, 15806, 15765, 15794, 15779, 15747, 15774]

// Module 15805
import _mod15744 from "module_15744" /* 15744 */;
import _mod15745 from "module_15745" /* 15745 */;
import _mod15747 from "module_15747" /* 15747 */;
import _mod15748 from "module_15748" /* 15748 */;
import _mod15765 from "module_15765" /* 15765 */;
import _mod15794 from "module_15794" /* 15794 */;

let closure_4 = _mod15748([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod15765(arg0);
    const length = arguments.length;
    const f = _mod15794.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod15747(arguments[num]);
      if (f) {
        let tmp8 = tmp3(15806)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(15806)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod15744;
        if (tmp12) {
          tmp12 = !tmp10(15774)(tmp2, tmp5, tmp9);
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
