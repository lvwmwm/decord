// Module ID: 16596
// Function ID: 16597
// Dependencies: [16597, 16608, 16610, 16613, 16616, 16617]

// Module 16596
import _mod16597 from "module_16597" /* 16597 */;
import _mod16608 from "module_16608" /* 16608 */;
import _mod16610 from "module_16610" /* 16610 */;
import _mod16613 from "module_16613" /* 16613 */;
import _mod16616 from "module_16616" /* 16616 */;
import _mod16617 from "module_16617" /* 16617 */;

let closure_3 = _mod16597("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16608(arg0)) {
    if (!_mod16610(arg0)) {
      let str = arg1;
      const tmp4 = _mod16613(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16616(tmp4, arg0, str);
        if (_mod16608(tmp5)) {
          if (!_mod16610(tmp5)) {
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
        return _mod16617(arg0, str2);
      }
    }
  }
  return arg0;
};
