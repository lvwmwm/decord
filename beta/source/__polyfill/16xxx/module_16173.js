// Module ID: 16173
// Function ID: 16174
// Dependencies: [16165, 16164, 16172]

// Module 16173
import _mod16164 from "module_16164" /* 16164 */;
import _mod16165 from "module_16165" /* 16165 */;
import _mod16172 from "module_16172" /* 16172 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16165(toString)) {
      const tmpResult = _mod16164;
      const tmp4 = _mod16172(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16165(valueOf)) {
    const tmp5Result = _mod16164;
    const tmp8 = _mod16172(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16165(toString2)) {
      const tmp5Result2 = _mod16164;
      const tmp10 = _mod16172(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
