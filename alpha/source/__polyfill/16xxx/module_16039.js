// Module ID: 16039
// Function ID: 16040
// Dependencies: [16037, 16011]

// Module 16039
import _mod16011 from "module_16011" /* 16011 */;
import _mod16037 from "module_16037" /* 16037 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16011[arg0];
    let tmp8;
    if (_mod16037(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16011[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16011)[arg0][arg1];
    }
  }
  return tmp3;
};
