// Module ID: 16157
// Function ID: 16158
// Dependencies: [16158, 16155, 16160]

// Module 16157
import _mod16155 from "module_16155" /* 16155 */;
import _mod16158 from "module_16158" /* 16158 */;
import _mod16160 from "module_16160" /* 16160 */;

let fn = Object;
let closure_3 = _mod16158("".split);
if (_mod16155(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16160(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
