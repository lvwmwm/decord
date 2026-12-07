// Module ID: 16159
// Function ID: 16160
// Dependencies: [16138]

// Module 16159
import _mod16138 from "module_16138" /* 16138 */;

const tmp = _mod16138.navigator && _mod16138.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
