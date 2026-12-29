// Module ID: 16789
// Function ID: 16790
// Dependencies: [16790, 16787, 16792]

// Module 16789
import _mod16787 from "module_16787" /* 16787 */;
import _mod16790 from "module_16790" /* 16790 */;
import _mod16792 from "module_16792" /* 16792 */;

let fn = Object;
let closure_3 = _mod16790("".split);
if (_mod16787(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16792(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
