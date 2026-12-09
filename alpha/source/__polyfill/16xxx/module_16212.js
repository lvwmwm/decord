// Module ID: 16212
// Function ID: 16213
// Dependencies: [16204, 16203, 16211]

// Module 16212
import _mod16203 from "module_16203" /* 16203 */;
import _mod16204 from "module_16204" /* 16204 */;
import _mod16211 from "module_16211" /* 16211 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16204(toString)) {
      const tmpResult = _mod16203;
      const tmp4 = _mod16211(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16204(valueOf)) {
    const tmp5Result = _mod16203;
    const tmp8 = _mod16211(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16204(toString2)) {
      const tmp5Result2 = _mod16203;
      const tmp10 = _mod16211(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
