// Module ID: 15747
// Function ID: 15748
// Dependencies: [15748, 15745, 15750]

// Module 15747
import _mod15745 from "module_15745" /* 15745 */;
import _mod15748 from "module_15748" /* 15748 */;
import _mod15750 from "module_15750" /* 15750 */;

let fn = Object;
let closure_3 = _mod15748("".split);
if (_mod15745(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod15750(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
