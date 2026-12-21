// Module ID: 16652
// Function ID: 16653
// Dependencies: [16595, 16592, 16591, 16653, 16612, 16641, 16626, 16594, 16621]

// Module 16652
import _mod16591 from "module_16591" /* 16591 */;
import _mod16592 from "module_16592" /* 16592 */;
import _mod16594 from "module_16594" /* 16594 */;
import _mod16595 from "module_16595" /* 16595 */;
import _mod16612 from "module_16612" /* 16612 */;
import _mod16641 from "module_16641" /* 16641 */;

let closure_4 = _mod16595([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16612(arg0);
    const length = arguments.length;
    const f = _mod16641.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16594(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16653)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16653)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16591;
        if (tmp12) {
          tmp12 = !tmp10(16621)(tmp2, tmp5, tmp9);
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
