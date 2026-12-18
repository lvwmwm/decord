// Module ID: 16587
// Function ID: 16588
// Dependencies: [16530, 16527, 16526, 16588, 16547, 16576, 16561, 16529, 16556]

// Module 16587
import _mod16526 from "module_16526" /* 16526 */;
import _mod16527 from "module_16527" /* 16527 */;
import _mod16529 from "module_16529" /* 16529 */;
import _mod16530 from "module_16530" /* 16530 */;
import _mod16547 from "module_16547" /* 16547 */;
import _mod16576 from "module_16576" /* 16576 */;

let closure_4 = _mod16530([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16547(arg0);
    const length = arguments.length;
    const f = _mod16576.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16529(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16588)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16588)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16526;
        if (tmp12) {
          tmp12 = !tmp10(16556)(tmp2, tmp5, tmp9);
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
