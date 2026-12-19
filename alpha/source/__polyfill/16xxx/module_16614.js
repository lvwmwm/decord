// Module ID: 16614
// Function ID: 16615
// Dependencies: [16606, 16605, 16613]

// Module 16614
import _mod16605 from "module_16605" /* 16605 */;
import _mod16606 from "module_16606" /* 16606 */;
import _mod16613 from "module_16613" /* 16613 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16606(toString)) {
      const tmpResult = _mod16605;
      const tmp4 = _mod16613(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16606(valueOf)) {
    const tmp5Result = _mod16605;
    const tmp8 = _mod16613(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16606(toString2)) {
      const tmp5Result2 = _mod16605;
      const tmp10 = _mod16613(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
