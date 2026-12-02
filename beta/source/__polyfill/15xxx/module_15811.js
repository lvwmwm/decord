// Module ID: 15811
// Function ID: 15812
// Dependencies: [15812, 15823, 15825, 15828, 15831, 15832]

// Module 15811
import _mod15812 from "module_15812" /* 15812 */;
import _mod15823 from "module_15823" /* 15823 */;
import _mod15825 from "module_15825" /* 15825 */;
import _mod15828 from "module_15828" /* 15828 */;
import _mod15831 from "module_15831" /* 15831 */;
import _mod15832 from "module_15832" /* 15832 */;

let closure_3 = _mod15812("toPrimitive");

export default function(arg0, arg1) {
  if (_mod15823(arg0)) {
    if (!_mod15825(arg0)) {
      let str = arg1;
      const tmp4 = _mod15828(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod15831(tmp4, arg0, str);
        if (_mod15823(tmp5)) {
          if (!_mod15825(tmp5)) {
            const self = this;
            const self2 = this;
            const tmp7 = new TypeError("Can't convert object to primitive value");
            throw tmp7;
          }
        }
        return tmp5;
      } else {
        let str2 = str;
        if (undefined === str) {
          str2 = "number";
        }
        return _mod15832(arg0, str2);
      }
    }
  }
  return arg0;
};
