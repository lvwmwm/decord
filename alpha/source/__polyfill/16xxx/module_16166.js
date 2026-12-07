// Module ID: 16166
// Function ID: 16167
// Dependencies: [16164, 16138]

// Module 16166
import _mod16138 from "module_16138" /* 16138 */;
import _mod16164 from "module_16164" /* 16164 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16138[arg0];
    let tmp8;
    if (_mod16164(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16138[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16138)[arg0][arg1];
    }
  }
  return tmp3;
};
