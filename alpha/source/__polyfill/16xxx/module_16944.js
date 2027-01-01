// Module ID: 16944
// Function ID: 16945
// Dependencies: [16896, 16903]

// Module 16944
import _mod16896 from "module_16896" /* 16896 */;
import _mod16903 from "module_16903" /* 16903 */;

let closure_2 = _mod16896("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16903(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
