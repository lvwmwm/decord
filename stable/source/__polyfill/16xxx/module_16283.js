// Module ID: 16283
// Function ID: 16284
// Dependencies: [16284, 16295, 16297, 16300, 16303, 16304]

// Module 16283
import _mod16284 from "module_16284" /* 16284 */;
import _mod16295 from "module_16295" /* 16295 */;
import _mod16297 from "module_16297" /* 16297 */;
import _mod16300 from "module_16300" /* 16300 */;
import _mod16303 from "module_16303" /* 16303 */;
import _mod16304 from "module_16304" /* 16304 */;

let closure_3 = _mod16284("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16295(arg0)) {
    if (!_mod16297(arg0)) {
      let str = arg1;
      const tmp4 = _mod16300(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16303(tmp4, arg0, str);
        if (_mod16295(tmp5)) {
          if (!_mod16297(tmp5)) {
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
        return _mod16304(arg0, str2);
      }
    }
  }
  return arg0;
};
