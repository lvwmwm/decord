// Module ID: 16393
// Function ID: 16394
// Dependencies: [16385, 16384, 16392]

// Module 16393
import _mod16384 from "module_16384" /* 16384 */;
import _mod16385 from "module_16385" /* 16385 */;
import _mod16392 from "module_16392" /* 16392 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16385(toString)) {
      const tmpResult = _mod16384;
      const tmp4 = _mod16392(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16385(valueOf)) {
    const tmp5Result = _mod16384;
    const tmp8 = _mod16392(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16385(toString2)) {
      const tmp5Result2 = _mod16384;
      const tmp10 = _mod16392(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
