// Module ID: 16387
// Function ID: 16388
// Dependencies: [16385, 16359]

// Module 16387
import _mod16359 from "module_16359" /* 16359 */;
import _mod16385 from "module_16385" /* 16385 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16359[arg0];
    let tmp8;
    if (_mod16385(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16359[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16359)[arg0][arg1];
    }
  }
  return tmp3;
};
