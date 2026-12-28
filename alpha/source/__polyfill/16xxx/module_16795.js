// Module ID: 16795
// Function ID: 16796
// Dependencies: [16747, 16754]

// Module 16795
import _mod16747 from "module_16747" /* 16747 */;
import _mod16754 from "module_16754" /* 16754 */;

let closure_2 = _mod16747("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16754(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
