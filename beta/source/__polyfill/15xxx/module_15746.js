// Module ID: 15746
// Function ID: 15747
// Dependencies: [15747, 15744, 15749]

// Module 15746
import _mod15744 from "module_15744" /* 15744 */;
import _mod15747 from "module_15747" /* 15747 */;
import _mod15749 from "module_15749" /* 15749 */;

let fn = Object;
let closure_3 = _mod15747("".split);
if (_mod15744(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod15749(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
