// Module ID: 16760
// Function ID: 16761
// Dependencies: [16758, 16732]

// Module 16760
import _mod16732 from "module_16732" /* 16732 */;
import _mod16758 from "module_16758" /* 16758 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16732[arg0];
    let tmp8;
    if (_mod16758(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16732[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16732)[arg0][arg1];
    }
  }
  return tmp3;
};
