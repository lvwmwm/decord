// Module ID: 16202
// Function ID: 16203
// Dependencies: [16154, 16161]

// Module 16202
import _mod16154 from "module_16154" /* 16154 */;
import _mod16161 from "module_16161" /* 16161 */;

let closure_2 = _mod16154("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16161(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
