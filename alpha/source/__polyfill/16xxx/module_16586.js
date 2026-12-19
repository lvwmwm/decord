// Module ID: 16586
// Function ID: 16587
// Dependencies: [16587, 16584, 16589]

// Module 16586
import _mod16584 from "module_16584" /* 16584 */;
import _mod16587 from "module_16587" /* 16587 */;
import _mod16589 from "module_16589" /* 16589 */;

let fn = Object;
let closure_3 = _mod16587("".split);
if (_mod16584(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16589(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
