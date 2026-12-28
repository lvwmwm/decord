// Module ID: 16738
// Function ID: 16739
// Dependencies: [16739, 16736, 16741]

// Module 16738
import _mod16736 from "module_16736" /* 16736 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16741 from "module_16741" /* 16741 */;

let fn = Object;
let closure_3 = _mod16739("".split);
if (_mod16736(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16741(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
