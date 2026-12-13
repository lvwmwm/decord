// Module ID: 16330
// Function ID: 16331
// Dependencies: [16282, 16289]

// Module 16330
import _mod16282 from "module_16282" /* 16282 */;
import _mod16289 from "module_16289" /* 16289 */;

let closure_2 = _mod16282("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16289(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
