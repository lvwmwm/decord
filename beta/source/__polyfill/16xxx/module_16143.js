// Module ID: 16143
// Function ID: 16144
// Dependencies: [16144, 16141, 16146]

// Module 16143
import _mod16141 from "module_16141" /* 16141 */;
import _mod16144 from "module_16144" /* 16144 */;
import _mod16146 from "module_16146" /* 16146 */;

let fn = Object;
let closure_3 = _mod16144("".split);
if (_mod16141(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16146(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
