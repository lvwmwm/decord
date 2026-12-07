// Module ID: 16151
// Function ID: 16152
// Dependencies: [16152, 16163, 16165, 16168, 16171, 16172]

// Module 16151
import _mod16152 from "module_16152" /* 16152 */;
import _mod16163 from "module_16163" /* 16163 */;
import _mod16165 from "module_16165" /* 16165 */;
import _mod16168 from "module_16168" /* 16168 */;
import _mod16171 from "module_16171" /* 16171 */;
import _mod16172 from "module_16172" /* 16172 */;

let closure_3 = _mod16152("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16163(arg0)) {
    if (!_mod16165(arg0)) {
      let str = arg1;
      const tmp4 = _mod16168(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16171(tmp4, arg0, str);
        if (_mod16163(tmp5)) {
          if (!_mod16165(tmp5)) {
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
        return _mod16172(arg0, str2);
      }
    }
  }
  return arg0;
};
