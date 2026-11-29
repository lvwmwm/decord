// Module ID: 15803
// Function ID: 15804
// Dependencies: [15755, 15762]

// Module 15803
import _mod15755 from "module_15755" /* 15755 */;
import _mod15762 from "module_15762" /* 15762 */;

let closure_2 = _mod15755("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod15762(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
