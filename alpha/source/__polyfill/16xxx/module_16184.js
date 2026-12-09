// Module ID: 16184
// Function ID: 16185
// Dependencies: [16185, 16182, 16187]

// Module 16184
import _mod16182 from "module_16182" /* 16182 */;
import _mod16185 from "module_16185" /* 16185 */;
import _mod16187 from "module_16187" /* 16187 */;

let fn = Object;
let closure_3 = _mod16185("".split);
if (_mod16182(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16187(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
