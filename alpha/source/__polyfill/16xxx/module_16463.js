// Module ID: 16463
// Function ID: 16464
// Dependencies: [16415, 16422]

// Module 16463
import _mod16415 from "module_16415" /* 16415 */;
import _mod16422 from "module_16422" /* 16422 */;

let closure_2 = _mod16415("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16422(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
