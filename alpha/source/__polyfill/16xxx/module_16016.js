// Module ID: 16016
// Function ID: 16017
// Dependencies: [16017, 16014, 16019]

// Module 16016
import _mod16014 from "module_16014" /* 16014 */;
import _mod16017 from "module_16017" /* 16017 */;
import _mod16019 from "module_16019" /* 16019 */;

let fn = Object;
let closure_3 = _mod16017("".split);
if (_mod16014(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16019(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
