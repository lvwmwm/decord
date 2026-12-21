// Module ID: 16594
// Function ID: 16595
// Dependencies: [16595, 16592, 16597]

// Module 16594
import _mod16592 from "module_16592" /* 16592 */;
import _mod16595 from "module_16595" /* 16595 */;
import _mod16597 from "module_16597" /* 16597 */;

let fn = Object;
let closure_3 = _mod16595("".split);
if (_mod16592(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16597(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
