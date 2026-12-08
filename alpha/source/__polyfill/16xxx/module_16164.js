// Module ID: 16164
// Function ID: 16165
// Dependencies: [16165, 16176, 16178, 16181, 16184, 16185]

// Module 16164
import _mod16165 from "module_16165" /* 16165 */;
import _mod16176 from "module_16176" /* 16176 */;
import _mod16178 from "module_16178" /* 16178 */;
import _mod16181 from "module_16181" /* 16181 */;
import _mod16184 from "module_16184" /* 16184 */;
import _mod16185 from "module_16185" /* 16185 */;

let closure_3 = _mod16165("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16176(arg0)) {
    if (!_mod16178(arg0)) {
      let str = arg1;
      const tmp4 = _mod16181(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16184(tmp4, arg0, str);
        if (_mod16176(tmp5)) {
          if (!_mod16178(tmp5)) {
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
        return _mod16185(arg0, str2);
      }
    }
  }
  return arg0;
};
