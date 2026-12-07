// Module ID: 16172
// Function ID: 16173
// Dependencies: [16164, 16163, 16171]

// Module 16172
import _mod16163 from "module_16163" /* 16163 */;
import _mod16164 from "module_16164" /* 16164 */;
import _mod16171 from "module_16171" /* 16171 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16164(toString)) {
      const tmpResult = _mod16163;
      const tmp4 = _mod16171(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16164(valueOf)) {
    const tmp5Result = _mod16163;
    const tmp8 = _mod16171(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16164(toString2)) {
      const tmp5Result2 = _mod16163;
      const tmp10 = _mod16171(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
