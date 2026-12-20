// Module ID: 16611
// Function ID: 16612
// Dependencies: [16609, 16583]

// Module 16611
import _mod16583 from "module_16583" /* 16583 */;
import _mod16609 from "module_16609" /* 16609 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16583[arg0];
    let tmp8;
    if (_mod16609(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16583[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16583)[arg0][arg1];
    }
  }
  return tmp3;
};
