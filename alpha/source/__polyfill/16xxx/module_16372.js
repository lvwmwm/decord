// Module ID: 16372
// Function ID: 16373
// Dependencies: [16373, 16384, 16386, 16389, 16392, 16393]

// Module 16372
import _mod16373 from "module_16373" /* 16373 */;
import _mod16384 from "module_16384" /* 16384 */;
import _mod16386 from "module_16386" /* 16386 */;
import _mod16389 from "module_16389" /* 16389 */;
import _mod16392 from "module_16392" /* 16392 */;
import _mod16393 from "module_16393" /* 16393 */;

let closure_3 = _mod16373("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16384(arg0)) {
    if (!_mod16386(arg0)) {
      let str = arg1;
      const tmp4 = _mod16389(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16392(tmp4, arg0, str);
        if (_mod16384(tmp5)) {
          if (!_mod16386(tmp5)) {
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
        return _mod16393(arg0, str2);
      }
    }
  }
  return arg0;
};
