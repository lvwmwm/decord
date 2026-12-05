// Module ID: 16045
// Function ID: 16046
// Dependencies: [16037, 16036, 16044]

// Module 16045
import _mod16036 from "module_16036" /* 16036 */;
import _mod16037 from "module_16037" /* 16037 */;
import _mod16044 from "module_16044" /* 16044 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16037(toString)) {
      const tmpResult = _mod16036;
      const tmp4 = _mod16044(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16037(valueOf)) {
    const tmp5Result = _mod16036;
    const tmp8 = _mod16044(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16037(toString2)) {
      const tmp5Result2 = _mod16036;
      const tmp10 = _mod16044(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
