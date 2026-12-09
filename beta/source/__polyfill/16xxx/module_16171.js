// Module ID: 16171
// Function ID: 16172
// Dependencies: [16163, 16162, 16170]

// Module 16171
import _mod16162 from "module_16162" /* 16162 */;
import _mod16163 from "module_16163" /* 16163 */;
import _mod16170 from "module_16170" /* 16170 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16163(toString)) {
      const tmpResult = _mod16162;
      const tmp4 = _mod16170(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16163(valueOf)) {
    const tmp5Result = _mod16162;
    const tmp8 = _mod16170(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16163(toString2)) {
      const tmp5Result2 = _mod16162;
      const tmp10 = _mod16170(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
