// Module ID: 15976
// Function ID: 15977
// Dependencies: [15968, 15967, 15975]

// Module 15976
import _mod15967 from "module_15967" /* 15967 */;
import _mod15968 from "module_15968" /* 15968 */;
import _mod15975 from "module_15975" /* 15975 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod15968(toString)) {
      const tmpResult = _mod15967;
      const tmp4 = _mod15975(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod15968(valueOf)) {
    const tmp5Result = _mod15967;
    const tmp8 = _mod15975(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod15968(toString2)) {
      const tmp5Result2 = _mod15967;
      const tmp10 = _mod15975(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
