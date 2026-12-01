// Module ID: 15804
// Function ID: 15805
// Dependencies: [15756, 15763]

// Module 15804
import _mod15756 from "module_15756" /* 15756 */;
import _mod15763 from "module_15763" /* 15763 */;

let closure_2 = _mod15756("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod15763(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
