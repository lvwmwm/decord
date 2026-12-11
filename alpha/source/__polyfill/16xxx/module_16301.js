// Module ID: 16301
// Function ID: 16302
// Dependencies: [16253, 16260]

// Module 16301
import _mod16253 from "module_16253" /* 16253 */;
import _mod16260 from "module_16260" /* 16260 */;

let closure_2 = _mod16253("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16260(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
