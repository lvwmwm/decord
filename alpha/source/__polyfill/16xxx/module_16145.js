// Module ID: 16145
// Function ID: 16146
// Dependencies: [16097, 16104]

// Module 16145
import _mod16097 from "module_16097" /* 16097 */;
import _mod16104 from "module_16104" /* 16104 */;

let closure_2 = _mod16097("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16104(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
