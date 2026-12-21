// Module ID: 16616
// Function ID: 16617
// Dependencies: [16614, 16588]

// Module 16616
import _mod16588 from "module_16588" /* 16588 */;
import _mod16614 from "module_16614" /* 16614 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16588[arg0];
    let tmp8;
    if (_mod16614(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16588[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16588)[arg0][arg1];
    }
  }
  return tmp3;
};
