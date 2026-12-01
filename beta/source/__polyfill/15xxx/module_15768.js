// Module ID: 15768
// Function ID: 15769
// Dependencies: [15766, 15740]

// Module 15768
import _mod15740 from "module_15740" /* 15740 */;
import _mod15766 from "module_15766" /* 15766 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod15740[arg0];
    let tmp8;
    if (_mod15766(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod15740[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(15740)[arg0][arg1];
    }
  }
  return tmp3;
};
