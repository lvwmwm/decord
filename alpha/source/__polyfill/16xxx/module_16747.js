// Module ID: 16747
// Function ID: 16748
// Dependencies: [16739, 16738, 16746]

// Module 16747
import _mod16738 from "module_16738" /* 16738 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16746 from "module_16746" /* 16746 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16739(toString)) {
      const tmpResult = _mod16738;
      const tmp4 = _mod16746(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16739(valueOf)) {
    const tmp5Result = _mod16738;
    const tmp8 = _mod16746(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16739(toString2)) {
      const tmp5Result2 = _mod16738;
      const tmp10 = _mod16746(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
