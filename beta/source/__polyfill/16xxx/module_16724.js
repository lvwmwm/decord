// Module ID: 16724
// Function ID: 16725
// Dependencies: [16725, 16736, 16738, 16741, 16744, 16745]

// Module 16724
import _mod16725 from "module_16725" /* 16725 */;
import _mod16736 from "module_16736" /* 16736 */;
import _mod16738 from "module_16738" /* 16738 */;
import _mod16741 from "module_16741" /* 16741 */;
import _mod16744 from "module_16744" /* 16744 */;
import _mod16745 from "module_16745" /* 16745 */;

let closure_3 = _mod16725("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16736(arg0)) {
    if (!_mod16738(arg0)) {
      let str = arg1;
      const tmp4 = _mod16741(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16744(tmp4, arg0, str);
        if (_mod16736(tmp5)) {
          if (!_mod16738(tmp5)) {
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
        return _mod16745(arg0, str2);
      }
    }
  }
  return arg0;
};
