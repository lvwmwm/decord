// Module ID: 16165
// Function ID: 16166
// Dependencies: [16163, 16137]

// Module 16165
import _mod16137 from "module_16137" /* 16137 */;
import _mod16163 from "module_16163" /* 16163 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16137[arg0];
    let tmp8;
    if (_mod16163(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16137[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16137)[arg0][arg1];
    }
  }
  return tmp3;
};
