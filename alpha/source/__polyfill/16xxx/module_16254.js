// Module ID: 16254
// Function ID: 16255
// Dependencies: [16246, 16245, 16253]

// Module 16254
import _mod16245 from "module_16245" /* 16245 */;
import _mod16246 from "module_16246" /* 16246 */;
import _mod16253 from "module_16253" /* 16253 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16246(toString)) {
      const tmpResult = _mod16245;
      const tmp4 = _mod16253(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16246(valueOf)) {
    const tmp5Result = _mod16245;
    const tmp8 = _mod16253(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16246(toString2)) {
      const tmp5Result2 = _mod16245;
      const tmp10 = _mod16253(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
