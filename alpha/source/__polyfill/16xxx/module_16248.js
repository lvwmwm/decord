// Module ID: 16248
// Function ID: 16249
// Dependencies: [16246, 16220]

// Module 16248
import _mod16220 from "module_16220" /* 16220 */;
import _mod16246 from "module_16246" /* 16246 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16220[arg0];
    let tmp8;
    if (_mod16246(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16220[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16220)[arg0][arg1];
    }
  }
  return tmp3;
};
