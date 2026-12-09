// Module ID: 16145
// Function ID: 16146
// Dependencies: [16146, 16143, 16148]

// Module 16145
import _mod16143 from "module_16143" /* 16143 */;
import _mod16146 from "module_16146" /* 16146 */;
import _mod16148 from "module_16148" /* 16148 */;

let fn = Object;
let closure_3 = _mod16146("".split);
if (_mod16143(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16148(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
