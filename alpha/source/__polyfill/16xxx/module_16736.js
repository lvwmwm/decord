// Module ID: 16736
// Function ID: 16737
// Dependencies: [16737, 16748, 16750, 16753, 16756, 16757]

// Module 16736
import _mod16737 from "module_16737" /* 16737 */;
import _mod16748 from "module_16748" /* 16748 */;
import _mod16750 from "module_16750" /* 16750 */;
import _mod16753 from "module_16753" /* 16753 */;
import _mod16756 from "module_16756" /* 16756 */;
import _mod16757 from "module_16757" /* 16757 */;

let closure_3 = _mod16737("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16748(arg0)) {
    if (!_mod16750(arg0)) {
      let str = arg1;
      const tmp4 = _mod16753(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16756(tmp4, arg0, str);
        if (_mod16748(tmp5)) {
          if (!_mod16750(tmp5)) {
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
        return _mod16757(arg0, str2);
      }
    }
  }
  return arg0;
};
