// Module ID: 16273
// Function ID: 16274
// Dependencies: [16274, 16271, 16276]

// Module 16273
import _mod16271 from "module_16271" /* 16271 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16276 from "module_16276" /* 16276 */;

let fn = Object;
let closure_3 = _mod16274("".split);
if (_mod16271(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16276(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
