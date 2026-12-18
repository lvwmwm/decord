// Module ID: 16551
// Function ID: 16552
// Dependencies: [16549, 16523]

// Module 16551
import _mod16523 from "module_16523" /* 16523 */;
import _mod16549 from "module_16549" /* 16549 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16523[arg0];
    let tmp8;
    if (_mod16549(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16523[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16523)[arg0][arg1];
    }
  }
  return tmp3;
};
