// Module ID: 15832
// Function ID: 15833
// Dependencies: [15824, 15823, 15831]

// Module 15832
import _mod15823 from "module_15823" /* 15823 */;
import _mod15824 from "module_15824" /* 15824 */;
import _mod15831 from "module_15831" /* 15831 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod15824(toString)) {
      const tmpResult = _mod15823;
      const tmp4 = _mod15831(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod15824(valueOf)) {
    const tmp5Result = _mod15823;
    const tmp8 = _mod15831(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod15824(toString2)) {
      const tmp5Result2 = _mod15823;
      const tmp10 = _mod15831(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
