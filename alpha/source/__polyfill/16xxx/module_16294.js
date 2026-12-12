// Module ID: 16294
// Function ID: 16295
// Dependencies: [16292, 16266]

// Module 16294
import _mod16266 from "module_16266" /* 16266 */;
import _mod16292 from "module_16292" /* 16292 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16266[arg0];
    let tmp8;
    if (_mod16292(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16266[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16266)[arg0][arg1];
    }
  }
  return tmp3;
};
