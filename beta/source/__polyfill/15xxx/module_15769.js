// Module ID: 15769
// Function ID: 15770
// Dependencies: [15767, 15741]

// Module 15769
import _mod15741 from "module_15741" /* 15741 */;
import _mod15767 from "module_15767" /* 15767 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod15741[arg0];
    let tmp8;
    if (_mod15767(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod15741[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(15741)[arg0][arg1];
    }
  }
  return tmp3;
};
