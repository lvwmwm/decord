// Module ID: 16717
// Function ID: 16718
// Dependencies: [16718, 16715, 16720]

// Module 16717
import _mod16715 from "module_16715" /* 16715 */;
import _mod16718 from "module_16718" /* 16718 */;
import _mod16720 from "module_16720" /* 16720 */;

let fn = Object;
let closure_3 = _mod16718("".split);
if (_mod16715(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16720(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
