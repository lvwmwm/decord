// Module ID: 16752
// Function ID: 16753
// Dependencies: [16750, 16724]

// Module 16752
import _mod16724 from "module_16724" /* 16724 */;
import _mod16750 from "module_16750" /* 16750 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16724[arg0];
    let tmp8;
    if (_mod16750(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16724[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16724)[arg0][arg1];
    }
  }
  return tmp3;
};
