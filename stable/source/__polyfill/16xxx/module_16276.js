// Module ID: 16276
// Function ID: 16277
// Dependencies: [16277, 16274, 16279]

// Module 16276
import _mod16274 from "module_16274" /* 16274 */;
import _mod16277 from "module_16277" /* 16277 */;
import _mod16279 from "module_16279" /* 16279 */;

let fn = Object;
let closure_3 = _mod16277("".split);
if (_mod16274(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16279(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
