// Module ID: 16272
// Function ID: 16273
// Dependencies: [16273, 16270, 16275]

// Module 16272
import _mod16270 from "module_16270" /* 16270 */;
import _mod16273 from "module_16273" /* 16273 */;
import _mod16275 from "module_16275" /* 16275 */;

let fn = Object;
let closure_3 = _mod16273("".split);
if (_mod16270(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16275(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
