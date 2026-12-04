// Module ID: 16038
// Function ID: 16039
// Dependencies: [16036, 16010]

// Module 16038
import _mod16010 from "module_16010" /* 16010 */;
import _mod16036 from "module_16036" /* 16036 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16010[arg0];
    let tmp8;
    if (_mod16036(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16010[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16010)[arg0][arg1];
    }
  }
  return tmp3;
};
