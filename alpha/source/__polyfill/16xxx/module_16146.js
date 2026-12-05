// Module ID: 16146
// Function ID: 16147
// Dependencies: [16089, 16086, 16085, 16147, 16106, 16135, 16120, 16088, 16115]

// Module 16146
import _mod16085 from "module_16085" /* 16085 */;
import _mod16086 from "module_16086" /* 16086 */;
import _mod16088 from "module_16088" /* 16088 */;
import _mod16089 from "module_16089" /* 16089 */;
import _mod16106 from "module_16106" /* 16106 */;
import _mod16135 from "module_16135" /* 16135 */;

let closure_4 = _mod16089([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16106(arg0);
    const length = arguments.length;
    const f = _mod16135.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16088(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16147)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16147)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16085;
        if (tmp12) {
          tmp12 = !tmp10(16115)(tmp2, tmp5, tmp9);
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
