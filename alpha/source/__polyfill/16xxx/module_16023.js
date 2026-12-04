// Module ID: 16023
// Function ID: 16024
// Dependencies: [16024, 16035, 16037, 16040, 16043, 16044]

// Module 16023
import _mod16024 from "module_16024" /* 16024 */;
import _mod16035 from "module_16035" /* 16035 */;
import _mod16037 from "module_16037" /* 16037 */;
import _mod16040 from "module_16040" /* 16040 */;
import _mod16043 from "module_16043" /* 16043 */;
import _mod16044 from "module_16044" /* 16044 */;

let closure_3 = _mod16024("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16035(arg0)) {
    if (!_mod16037(arg0)) {
      let str = arg1;
      const tmp4 = _mod16040(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16043(tmp4, arg0, str);
        if (_mod16035(tmp5)) {
          if (!_mod16037(tmp5)) {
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
        return _mod16044(arg0, str2);
      }
    }
  }
  return arg0;
};
