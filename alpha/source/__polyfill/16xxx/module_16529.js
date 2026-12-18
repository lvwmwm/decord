// Module ID: 16529
// Function ID: 16530
// Dependencies: [16530, 16527, 16532]

// Module 16529
import _mod16527 from "module_16527" /* 16527 */;
import _mod16530 from "module_16530" /* 16530 */;
import _mod16532 from "module_16532" /* 16532 */;

let fn = Object;
let closure_3 = _mod16530("".split);
if (_mod16527(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16532(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
