// Module ID: 16859
// Function ID: 16860
// Dependencies: [16860, 16871, 16873, 16876, 16879, 16880]

// Module 16859
import _mod16860 from "module_16860" /* 16860 */;
import _mod16871 from "module_16871" /* 16871 */;
import _mod16873 from "module_16873" /* 16873 */;
import _mod16876 from "module_16876" /* 16876 */;
import _mod16879 from "module_16879" /* 16879 */;
import _mod16880 from "module_16880" /* 16880 */;

let closure_3 = _mod16860("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16871(arg0)) {
    if (!_mod16873(arg0)) {
      let str = arg1;
      const tmp4 = _mod16876(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16879(tmp4, arg0, str);
        if (_mod16871(tmp5)) {
          if (!_mod16873(tmp5)) {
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
        return _mod16880(arg0, str2);
      }
    }
  }
  return arg0;
};
