// Module ID: 16651
// Function ID: 16652
// Dependencies: [16603, 16610]

// Module 16651
import _mod16603 from "module_16603" /* 16603 */;
import _mod16610 from "module_16610" /* 16610 */;

let closure_2 = _mod16603("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16610(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
