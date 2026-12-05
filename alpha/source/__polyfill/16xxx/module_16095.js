// Module ID: 16095
// Function ID: 16096
// Dependencies: [16096, 16107, 16109, 16112, 16115, 16116]

// Module 16095
import _mod16096 from "module_16096" /* 16096 */;
import _mod16107 from "module_16107" /* 16107 */;
import _mod16109 from "module_16109" /* 16109 */;
import _mod16112 from "module_16112" /* 16112 */;
import _mod16115 from "module_16115" /* 16115 */;
import _mod16116 from "module_16116" /* 16116 */;

let closure_3 = _mod16096("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16107(arg0)) {
    if (!_mod16109(arg0)) {
      let str = arg1;
      const tmp4 = _mod16112(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16115(tmp4, arg0, str);
        if (_mod16107(tmp5)) {
          if (!_mod16109(tmp5)) {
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
        return _mod16116(arg0, str2);
      }
    }
  }
  return arg0;
};
