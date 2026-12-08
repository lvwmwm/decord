// Module ID: 16179
// Function ID: 16180
// Dependencies: [16177, 16151]

// Module 16179
import _mod16151 from "module_16151" /* 16151 */;
import _mod16177 from "module_16177" /* 16177 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16151[arg0];
    let tmp8;
    if (_mod16177(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16151[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16151)[arg0][arg1];
    }
  }
  return tmp3;
};
