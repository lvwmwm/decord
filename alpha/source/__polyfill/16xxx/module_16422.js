// Module ID: 16422
// Function ID: 16423
// Dependencies: [16374, 16381]

// Module 16422
import _mod16374 from "module_16374" /* 16374 */;
import _mod16381 from "module_16381" /* 16381 */;

let closure_2 = _mod16374("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16381(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
