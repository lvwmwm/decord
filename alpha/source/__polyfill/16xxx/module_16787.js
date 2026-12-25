// Module ID: 16787
// Function ID: 16788
// Dependencies: [16739, 16746]

// Module 16787
import _mod16739 from "module_16739" /* 16739 */;
import _mod16746 from "module_16746" /* 16746 */;

let closure_2 = _mod16739("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16746(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
