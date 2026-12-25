// Module ID: 16758
// Function ID: 16759
// Dependencies: [16750, 16749, 16757]

// Module 16758
import _mod16749 from "module_16749" /* 16749 */;
import _mod16750 from "module_16750" /* 16750 */;
import _mod16757 from "module_16757" /* 16757 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16750(toString)) {
      const tmpResult = _mod16749;
      const tmp4 = _mod16757(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16750(valueOf)) {
    const tmp5Result = _mod16749;
    const tmp8 = _mod16757(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16750(toString2)) {
      const tmp5Result2 = _mod16749;
      const tmp10 = _mod16757(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
