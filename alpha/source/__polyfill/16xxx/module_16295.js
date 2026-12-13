// Module ID: 16295
// Function ID: 16296
// Dependencies: [16293, 16267]

// Module 16295
import _mod16267 from "module_16267" /* 16267 */;
import _mod16293 from "module_16293" /* 16293 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16267[arg0];
    let tmp8;
    if (_mod16293(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16267[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16267)[arg0][arg1];
    }
  }
  return tmp3;
};
