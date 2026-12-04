// Module ID: 16073
// Function ID: 16074
// Dependencies: [16025, 16032]

// Module 16073
import _mod16025 from "module_16025" /* 16025 */;
import _mod16032 from "module_16032" /* 16032 */;

let closure_2 = _mod16025("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16032(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
