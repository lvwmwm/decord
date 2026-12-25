// Module ID: 16737
// Function ID: 16738
// Dependencies: [16738, 16749, 16751, 16754, 16757, 16758]

// Module 16737
import _mod16738 from "module_16738" /* 16738 */;
import _mod16749 from "module_16749" /* 16749 */;
import _mod16751 from "module_16751" /* 16751 */;
import _mod16754 from "module_16754" /* 16754 */;
import _mod16757 from "module_16757" /* 16757 */;
import _mod16758 from "module_16758" /* 16758 */;

let closure_3 = _mod16738("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16749(arg0)) {
    if (!_mod16751(arg0)) {
      let str = arg1;
      const tmp4 = _mod16754(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16757(tmp4, arg0, str);
        if (_mod16749(tmp5)) {
          if (!_mod16751(tmp5)) {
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
        return _mod16758(arg0, str2);
      }
    }
  }
  return arg0;
};
