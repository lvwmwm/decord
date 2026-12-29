// Module ID: 16846
// Function ID: 16847
// Dependencies: [16798, 16805]

// Module 16846
import _mod16798 from "module_16798" /* 16798 */;
import _mod16805 from "module_16805" /* 16805 */;

let closure_2 = _mod16798("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16805(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
