// Module ID: 16557
// Function ID: 16558
// Dependencies: [16549, 16548, 16556]

// Module 16557
import _mod16548 from "module_16548" /* 16548 */;
import _mod16549 from "module_16549" /* 16549 */;
import _mod16556 from "module_16556" /* 16556 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16549(toString)) {
      const tmpResult = _mod16548;
      const tmp4 = _mod16556(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16549(valueOf)) {
    const tmp5Result = _mod16548;
    const tmp8 = _mod16556(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16549(toString2)) {
      const tmp5Result2 = _mod16548;
      const tmp10 = _mod16556(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
