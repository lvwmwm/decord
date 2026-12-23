// Module ID: 16776
// Function ID: 16777
// Dependencies: [16728, 16735]

// Module 16776
import _mod16728 from "module_16728" /* 16728 */;
import _mod16735 from "module_16735" /* 16735 */;

let closure_2 = _mod16728("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16735(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
