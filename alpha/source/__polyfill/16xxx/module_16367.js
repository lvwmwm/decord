// Module ID: 16367
// Function ID: 16368
// Dependencies: [16368, 16365, 16370]

// Module 16367
import _mod16365 from "module_16365" /* 16365 */;
import _mod16368 from "module_16368" /* 16368 */;
import _mod16370 from "module_16370" /* 16370 */;

let fn = Object;
let closure_3 = _mod16368("".split);
if (_mod16365(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16370(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
