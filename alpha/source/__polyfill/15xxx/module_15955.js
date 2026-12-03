// Module ID: 15955
// Function ID: 15956
// Dependencies: [15956, 15967, 15969, 15972, 15975, 15976]

// Module 15955
import _mod15956 from "module_15956" /* 15956 */;
import _mod15967 from "module_15967" /* 15967 */;
import _mod15969 from "module_15969" /* 15969 */;
import _mod15972 from "module_15972" /* 15972 */;
import _mod15975 from "module_15975" /* 15975 */;
import _mod15976 from "module_15976" /* 15976 */;

let closure_3 = _mod15956("toPrimitive");

export default function(arg0, arg1) {
  if (_mod15967(arg0)) {
    if (!_mod15969(arg0)) {
      let str = arg1;
      const tmp4 = _mod15972(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod15975(tmp4, arg0, str);
        if (_mod15967(tmp5)) {
          if (!_mod15969(tmp5)) {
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
        return _mod15976(arg0, str2);
      }
    }
  }
  return arg0;
};
