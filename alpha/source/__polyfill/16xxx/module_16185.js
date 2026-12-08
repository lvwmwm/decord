// Module ID: 16185
// Function ID: 16186
// Dependencies: [16177, 16176, 16184]

// Module 16185
import _mod16176 from "module_16176" /* 16176 */;
import _mod16177 from "module_16177" /* 16177 */;
import _mod16184 from "module_16184" /* 16184 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16177(toString)) {
      const tmpResult = _mod16176;
      const tmp4 = _mod16184(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16177(valueOf)) {
    const tmp5Result = _mod16176;
    const tmp8 = _mod16184(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16177(toString2)) {
      const tmp5Result2 = _mod16176;
      const tmp10 = _mod16184(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
