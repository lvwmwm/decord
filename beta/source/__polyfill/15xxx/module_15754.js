// Module ID: 15754
// Function ID: 15755
// Dependencies: [15755, 15766, 15768, 15771, 15774, 15775]

// Module 15754
import _mod15755 from "module_15755" /* 15755 */;
import _mod15766 from "module_15766" /* 15766 */;
import _mod15768 from "module_15768" /* 15768 */;
import _mod15771 from "module_15771" /* 15771 */;
import _mod15774 from "module_15774" /* 15774 */;
import _mod15775 from "module_15775" /* 15775 */;

let closure_3 = _mod15755("toPrimitive");

export default function(arg0, arg1) {
  if (_mod15766(arg0)) {
    if (!_mod15768(arg0)) {
      let str = arg1;
      const tmp4 = _mod15771(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod15774(tmp4, arg0, str);
        if (_mod15766(tmp5)) {
          if (!_mod15768(tmp5)) {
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
        return _mod15775(arg0, str2);
      }
    }
  }
  return arg0;
};
