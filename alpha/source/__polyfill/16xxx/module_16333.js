// Module ID: 16333
// Function ID: 16334
// Dependencies: [16285, 16292]

// Module 16333
import _mod16285 from "module_16285" /* 16285 */;
import _mod16292 from "module_16292" /* 16292 */;

let closure_2 = _mod16285("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16292(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
