// Module ID: 16017
// Function ID: 16018
// Dependencies: [16018, 16015, 16020]

// Module 16017
import _mod16015 from "module_16015" /* 16015 */;
import _mod16018 from "module_16018" /* 16018 */;
import _mod16020 from "module_16020" /* 16020 */;

let fn = Object;
let closure_3 = _mod16018("".split);
if (_mod16015(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16020(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
