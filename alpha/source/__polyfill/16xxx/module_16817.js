// Module ID: 16817
// Function ID: 16818
// Dependencies: [16809, 16808, 16816]

// Module 16817
import _mod16808 from "module_16808" /* 16808 */;
import _mod16809 from "module_16809" /* 16809 */;
import _mod16816 from "module_16816" /* 16816 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16809(toString)) {
      const tmpResult = _mod16808;
      const tmp4 = _mod16816(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16809(valueOf)) {
    const tmp5Result = _mod16808;
    const tmp8 = _mod16816(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16809(toString2)) {
      const tmp5Result2 = _mod16808;
      const tmp10 = _mod16816(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
