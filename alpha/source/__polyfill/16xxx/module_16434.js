// Module ID: 16434
// Function ID: 16435
// Dependencies: [16426, 16425, 16433]

// Module 16434
import _mod16425 from "module_16425" /* 16425 */;
import _mod16426 from "module_16426" /* 16426 */;
import _mod16433 from "module_16433" /* 16433 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16426(toString)) {
      const tmpResult = _mod16425;
      const tmp4 = _mod16433(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16426(valueOf)) {
    const tmp5Result = _mod16425;
    const tmp8 = _mod16433(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16426(toString2)) {
      const tmp5Result2 = _mod16425;
      const tmp10 = _mod16433(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
