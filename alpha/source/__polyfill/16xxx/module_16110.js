// Module ID: 16110
// Function ID: 16111
// Dependencies: [16108, 16082]

// Module 16110
import _mod16082 from "module_16082" /* 16082 */;
import _mod16108 from "module_16108" /* 16108 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16082[arg0];
    let tmp8;
    if (_mod16108(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16082[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16082)[arg0][arg1];
    }
  }
  return tmp3;
};
