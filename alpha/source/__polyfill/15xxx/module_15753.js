// Module ID: 15753
// Function ID: 15754
// Dependencies: [15754, 15765, 15767, 15770, 15773, 15774]

// Module 15753
import _mod15754 from "module_15754" /* 15754 */;
import _mod15765 from "module_15765" /* 15765 */;
import _mod15767 from "module_15767" /* 15767 */;
import _mod15770 from "module_15770" /* 15770 */;
import _mod15773 from "module_15773" /* 15773 */;
import _mod15774 from "module_15774" /* 15774 */;

let closure_3 = _mod15754("toPrimitive");

export default function(arg0, arg1) {
  if (_mod15765(arg0)) {
    if (!_mod15767(arg0)) {
      let str = arg1;
      const tmp4 = _mod15770(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod15773(tmp4, arg0, str);
        if (_mod15765(tmp5)) {
          if (!_mod15767(tmp5)) {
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
        return _mod15774(arg0, str2);
      }
    }
  }
  return arg0;
};
