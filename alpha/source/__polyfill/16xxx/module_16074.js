// Module ID: 16074
// Function ID: 16075
// Dependencies: [16026, 16033]

// Module 16074
import _mod16026 from "module_16026" /* 16026 */;
import _mod16033 from "module_16033" /* 16033 */;

let closure_2 = _mod16026("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16033(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
