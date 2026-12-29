// Module ID: 16847
// Function ID: 16848
// Dependencies: [16790, 16787, 16786, 16848, 16807, 16836, 16821, 16789, 16816]

// Module 16847
import _mod16786 from "module_16786" /* 16786 */;
import _mod16787 from "module_16787" /* 16787 */;
import _mod16789 from "module_16789" /* 16789 */;
import _mod16790 from "module_16790" /* 16790 */;
import _mod16807 from "module_16807" /* 16807 */;
import _mod16836 from "module_16836" /* 16836 */;

let closure_4 = _mod16790([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16807(arg0);
    const length = arguments.length;
    const f = _mod16836.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16789(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16848)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16848)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16786;
        if (tmp12) {
          tmp12 = !tmp10(16816)(tmp2, tmp5, tmp9);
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
