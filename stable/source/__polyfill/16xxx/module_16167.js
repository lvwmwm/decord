// Module ID: 16167
// Function ID: 16168
// Dependencies: [16165, 16139]

// Module 16167
import _mod16139 from "module_16139" /* 16139 */;
import _mod16165 from "module_16165" /* 16165 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16139[arg0];
    let tmp8;
    if (_mod16165(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16139[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16139)[arg0][arg1];
    }
  }
  return tmp3;
};
