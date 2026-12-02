// Module ID: 15861
// Function ID: 15862
// Dependencies: [15813, 15820]

// Module 15861
import _mod15813 from "module_15813" /* 15813 */;
import _mod15820 from "module_15820" /* 15820 */;

let closure_2 = _mod15813("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod15820(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
