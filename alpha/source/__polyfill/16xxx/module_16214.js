// Module ID: 16214
// Function ID: 16215
// Dependencies: [16166, 16173]

// Module 16214
import _mod16166 from "module_16166" /* 16166 */;
import _mod16173 from "module_16173" /* 16173 */;

let closure_2 = _mod16166("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16173(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
