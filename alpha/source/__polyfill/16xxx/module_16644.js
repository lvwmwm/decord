// Module ID: 16644
// Function ID: 16645
// Dependencies: [16587, 16584, 16583, 16645, 16604, 16633, 16618, 16586, 16613]

// Module 16644
import _mod16583 from "module_16583" /* 16583 */;
import _mod16584 from "module_16584" /* 16584 */;
import _mod16586 from "module_16586" /* 16586 */;
import _mod16587 from "module_16587" /* 16587 */;
import _mod16604 from "module_16604" /* 16604 */;
import _mod16633 from "module_16633" /* 16633 */;

let closure_4 = _mod16587([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16604(arg0);
    const length = arguments.length;
    const f = _mod16633.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16586(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16645)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16645)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16583;
        if (tmp12) {
          tmp12 = !tmp10(16613)(tmp2, tmp5, tmp9);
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
