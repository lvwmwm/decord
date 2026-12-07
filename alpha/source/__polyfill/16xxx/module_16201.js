// Module ID: 16201
// Function ID: 16202
// Dependencies: [16153, 16160]

// Module 16201
import _mod16153 from "module_16153" /* 16153 */;
import _mod16160 from "module_16160" /* 16160 */;

let closure_2 = _mod16153("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16160(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
