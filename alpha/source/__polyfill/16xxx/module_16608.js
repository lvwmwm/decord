// Module ID: 16608
// Function ID: 16609
// Dependencies: [16606, 16580]

// Module 16608
import _mod16580 from "module_16580" /* 16580 */;
import _mod16606 from "module_16606" /* 16606 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16580[arg0];
    let tmp8;
    if (_mod16606(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16580[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16580)[arg0][arg1];
    }
  }
  return tmp3;
};
