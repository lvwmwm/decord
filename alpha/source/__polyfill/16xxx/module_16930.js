// Module ID: 16930
// Function ID: 16931
// Dependencies: [16882, 16889]

// Module 16930
import _mod16882 from "module_16882" /* 16882 */;
import _mod16889 from "module_16889" /* 16889 */;

let closure_2 = _mod16882("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16889(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
