// Module ID: 16088
// Function ID: 16089
// Dependencies: [16089, 16086, 16091]

// Module 16088
import _mod16086 from "module_16086" /* 16086 */;
import _mod16089 from "module_16089" /* 16089 */;
import _mod16091 from "module_16091" /* 16091 */;

let fn = Object;
let closure_3 = _mod16089("".split);
if (_mod16086(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16091(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
