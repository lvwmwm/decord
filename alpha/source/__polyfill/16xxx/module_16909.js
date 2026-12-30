// Module ID: 16909
// Function ID: 16910
// Dependencies: [16861, 16868]

// Module 16909
import _mod16861 from "module_16861" /* 16861 */;
import _mod16868 from "module_16868" /* 16868 */;

let closure_2 = _mod16861("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16868(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
