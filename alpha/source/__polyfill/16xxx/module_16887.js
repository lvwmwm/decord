// Module ID: 16887
// Function ID: 16888
// Dependencies: [16888, 16885, 16890]

// Module 16887
import _mod16885 from "module_16885" /* 16885 */;
import _mod16888 from "module_16888" /* 16888 */;
import _mod16890 from "module_16890" /* 16890 */;

let fn = Object;
let closure_3 = _mod16888("".split);
if (_mod16885(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16890(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
