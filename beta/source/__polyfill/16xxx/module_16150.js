// Module ID: 16150
// Function ID: 16151
// Dependencies: [16151, 16162, 16164, 16167, 16170, 16171]

// Module 16150
import _mod16151 from "module_16151" /* 16151 */;
import _mod16162 from "module_16162" /* 16162 */;
import _mod16164 from "module_16164" /* 16164 */;
import _mod16167 from "module_16167" /* 16167 */;
import _mod16170 from "module_16170" /* 16170 */;
import _mod16171 from "module_16171" /* 16171 */;

let closure_3 = _mod16151("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16162(arg0)) {
    if (!_mod16164(arg0)) {
      let str = arg1;
      const tmp4 = _mod16167(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16170(tmp4, arg0, str);
        if (_mod16162(tmp5)) {
          if (!_mod16164(tmp5)) {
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
        return _mod16171(arg0, str2);
      }
    }
  }
  return arg0;
};
