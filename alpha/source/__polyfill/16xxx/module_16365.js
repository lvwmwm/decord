// Module ID: 16365
// Function ID: 16366
// Dependencies: [16366, 16363, 16368]

// Module 16365
import _mod16363 from "module_16363" /* 16363 */;
import _mod16366 from "module_16366" /* 16366 */;
import _mod16368 from "module_16368" /* 16368 */;

let fn = Object;
let closure_3 = _mod16366("".split);
if (_mod16363(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16368(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
