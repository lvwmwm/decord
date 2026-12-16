// Module ID: 16152
// Function ID: 16153
// Dependencies: [16153, 16164, 16166, 16169, 16172, 16173]

// Module 16152
import _mod16153 from "module_16153" /* 16153 */;
import _mod16164 from "module_16164" /* 16164 */;
import _mod16166 from "module_16166" /* 16166 */;
import _mod16169 from "module_16169" /* 16169 */;
import _mod16172 from "module_16172" /* 16172 */;
import _mod16173 from "module_16173" /* 16173 */;

let closure_3 = _mod16153("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16164(arg0)) {
    if (!_mod16166(arg0)) {
      let str = arg1;
      const tmp4 = _mod16169(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16172(tmp4, arg0, str);
        if (_mod16164(tmp5)) {
          if (!_mod16166(tmp5)) {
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
        return _mod16173(arg0, str2);
      }
    }
  }
  return arg0;
};
