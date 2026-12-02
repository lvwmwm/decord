// Module ID: 15804
// Function ID: 15805
// Dependencies: [15805, 15802, 15807]

// Module 15804
import _mod15802 from "module_15802" /* 15802 */;
import _mod15805 from "module_15805" /* 15805 */;
import _mod15807 from "module_15807" /* 15807 */;

let fn = Object;
let closure_3 = _mod15805("".split);
if (_mod15802(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod15807(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
