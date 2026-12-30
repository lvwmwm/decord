// Module ID: 16880
// Function ID: 16881
// Dependencies: [16872, 16871, 16879]

// Module 16880
import _mod16871 from "module_16871" /* 16871 */;
import _mod16872 from "module_16872" /* 16872 */;
import _mod16879 from "module_16879" /* 16879 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16872(toString)) {
      const tmpResult = _mod16871;
      const tmp4 = _mod16879(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16872(valueOf)) {
    const tmp5Result = _mod16871;
    const tmp8 = _mod16879(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16872(toString2)) {
      const tmp5Result2 = _mod16871;
      const tmp10 = _mod16879(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
