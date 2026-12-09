// Module ID: 16241
// Function ID: 16242
// Dependencies: [16193, 16200]

// Module 16241
import _mod16193 from "module_16193" /* 16193 */;
import _mod16200 from "module_16200" /* 16200 */;

let closure_2 = _mod16193("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16200(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
