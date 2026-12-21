// Module ID: 16622
// Function ID: 16623
// Dependencies: [16614, 16613, 16621]

// Module 16622
import _mod16613 from "module_16613" /* 16613 */;
import _mod16614 from "module_16614" /* 16614 */;
import _mod16621 from "module_16621" /* 16621 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16614(toString)) {
      const tmpResult = _mod16613;
      const tmp4 = _mod16621(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16614(valueOf)) {
    const tmp5Result = _mod16613;
    const tmp8 = _mod16621(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16614(toString2)) {
      const tmp5Result2 = _mod16613;
      const tmp10 = _mod16621(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
