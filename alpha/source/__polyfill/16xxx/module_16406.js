// Module ID: 16406
// Function ID: 16407
// Dependencies: [16407, 16404, 16409]

// Module 16406
import _mod16404 from "module_16404" /* 16404 */;
import _mod16407 from "module_16407" /* 16407 */;
import _mod16409 from "module_16409" /* 16409 */;

let fn = Object;
let closure_3 = _mod16407("".split);
if (_mod16404(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16409(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
