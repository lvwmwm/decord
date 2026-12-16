// Module ID: 16424
// Function ID: 16425
// Dependencies: [16376, 16383]

// Module 16424
import _mod16376 from "module_16376" /* 16376 */;
import _mod16383 from "module_16383" /* 16383 */;

let closure_2 = _mod16376("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16383(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
