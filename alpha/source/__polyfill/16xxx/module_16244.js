// Module ID: 16244
// Function ID: 16245
// Dependencies: [16245, 16242, 16247]

// Module 16244
import _mod16242 from "module_16242" /* 16242 */;
import _mod16245 from "module_16245" /* 16245 */;
import _mod16247 from "module_16247" /* 16247 */;

let fn = Object;
let closure_3 = _mod16245("".split);
if (_mod16242(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16247(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
