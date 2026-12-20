// Module ID: 16646
// Function ID: 16647
// Dependencies: [16598, 16605]

// Module 16646
import _mod16598 from "module_16598" /* 16598 */;
import _mod16605 from "module_16605" /* 16605 */;

let closure_2 = _mod16598("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16605(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
