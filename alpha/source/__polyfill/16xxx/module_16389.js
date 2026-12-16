// Module ID: 16389
// Function ID: 16390
// Dependencies: [16387, 16361]

// Module 16389
import _mod16361 from "module_16361" /* 16361 */;
import _mod16387 from "module_16387" /* 16387 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16361[arg0];
    let tmp8;
    if (_mod16387(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16361[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16361)[arg0][arg1];
    }
  }
  return tmp3;
};
