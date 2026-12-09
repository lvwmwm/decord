// Module ID: 15826
// Function ID: 15827
// Dependencies: [15824, 15798]

// Module 15826
import _mod15798 from "module_15798" /* 15798 */;
import _mod15824 from "module_15824" /* 15824 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod15798[arg0];
    let tmp8;
    if (_mod15824(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod15798[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(15798)[arg0][arg1];
    }
  }
  return tmp3;
};
