// Module ID: 16852
// Function ID: 16853
// Dependencies: [16853, 16850, 16855]

// Module 16852
import _mod16850 from "module_16850" /* 16850 */;
import _mod16853 from "module_16853" /* 16853 */;
import _mod16855 from "module_16855" /* 16855 */;

let fn = Object;
let closure_3 = _mod16853("".split);
if (_mod16850(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16855(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
