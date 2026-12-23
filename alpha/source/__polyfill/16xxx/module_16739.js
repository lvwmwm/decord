// Module ID: 16739
// Function ID: 16740
// Dependencies: [16737, 16711]

// Module 16739
import _mod16711 from "module_16711" /* 16711 */;
import _mod16737 from "module_16737" /* 16737 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16711[arg0];
    let tmp8;
    if (_mod16737(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16711[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16711)[arg0][arg1];
    }
  }
  return tmp3;
};
