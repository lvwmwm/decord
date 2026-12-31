// Module ID: 16873
// Function ID: 16874
// Dependencies: [16874, 16871, 16876]

// Module 16873
import _mod16871 from "module_16871" /* 16871 */;
import _mod16874 from "module_16874" /* 16874 */;
import _mod16876 from "module_16876" /* 16876 */;

let fn = Object;
let closure_3 = _mod16874("".split);
if (_mod16871(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16876(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
