// Module ID: 16586
// Function ID: 16587
// Dependencies: [16538, 16545]

// Module 16586
import _mod16538 from "module_16538" /* 16538 */;
import _mod16545 from "module_16545" /* 16545 */;

let closure_2 = _mod16538("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16545(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
