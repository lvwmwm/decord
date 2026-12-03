// Module ID: 16005
// Function ID: 16006
// Dependencies: [15957, 15964]

// Module 16005
import _mod15957 from "module_15957" /* 15957 */;
import _mod15964 from "module_15964" /* 15964 */;

let closure_2 = _mod15957("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod15964(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
