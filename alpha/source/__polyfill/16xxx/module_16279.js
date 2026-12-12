// Module ID: 16279
// Function ID: 16280
// Dependencies: [16280, 16291, 16293, 16296, 16299, 16300]

// Module 16279
import _mod16280 from "module_16280" /* 16280 */;
import _mod16291 from "module_16291" /* 16291 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16296 from "module_16296" /* 16296 */;
import _mod16299 from "module_16299" /* 16299 */;
import _mod16300 from "module_16300" /* 16300 */;

let closure_3 = _mod16280("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16291(arg0)) {
    if (!_mod16293(arg0)) {
      let str = arg1;
      const tmp4 = _mod16296(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16299(tmp4, arg0, str);
        if (_mod16291(tmp5)) {
          if (!_mod16293(tmp5)) {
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
        return _mod16300(arg0, str2);
      }
    }
  }
  return arg0;
};
