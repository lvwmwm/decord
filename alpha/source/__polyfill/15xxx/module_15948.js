// Module ID: 15948
// Function ID: 15949
// Dependencies: [15949, 15946, 15951]

// Module 15948
import _mod15946 from "module_15946" /* 15946 */;
import _mod15949 from "module_15949" /* 15949 */;
import _mod15951 from "module_15951" /* 15951 */;

let fn = Object;
let closure_3 = _mod15949("".split);
if (_mod15946(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod15951(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
