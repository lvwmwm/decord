// Module ID: 16283
// Function ID: 16284
// Dependencies: [16235, 16242]

// Module 16283
import _mod16235 from "module_16235" /* 16235 */;
import _mod16242 from "module_16242" /* 16242 */;

let closure_2 = _mod16235("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16242(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
