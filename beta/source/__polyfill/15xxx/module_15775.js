// Module ID: 15775
// Function ID: 15776
// Dependencies: [15767, 15766, 15774]

// Module 15775
import _mod15766 from "module_15766" /* 15766 */;
import _mod15767 from "module_15767" /* 15767 */;
import _mod15774 from "module_15774" /* 15774 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod15767(toString)) {
      const tmpResult = _mod15766;
      const tmp4 = _mod15774(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod15767(valueOf)) {
    const tmp5Result = _mod15766;
    const tmp8 = _mod15774(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod15767(toString2)) {
      const tmp5Result2 = _mod15766;
      const tmp10 = _mod15774(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
