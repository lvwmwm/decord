// Module ID: 16044
// Function ID: 16045
// Dependencies: [16036, 16035, 16043]

// Module 16044
import _mod16035 from "module_16035" /* 16035 */;
import _mod16036 from "module_16036" /* 16036 */;
import _mod16043 from "module_16043" /* 16043 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16036(toString)) {
      const tmpResult = _mod16035;
      const tmp4 = _mod16043(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16036(valueOf)) {
    const tmp5Result = _mod16035;
    const tmp8 = _mod16043(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16036(toString2)) {
      const tmp5Result2 = _mod16035;
      const tmp10 = _mod16043(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
