// Module ID: 16144
// Function ID: 16145
// Dependencies: [16145, 16142, 16147]

// Module 16144
import _mod16142 from "module_16142" /* 16142 */;
import _mod16145 from "module_16145" /* 16145 */;
import _mod16147 from "module_16147" /* 16147 */;

let fn = Object;
let closure_3 = _mod16145("".split);
if (_mod16142(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16147(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
