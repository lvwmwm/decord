// Module ID: 16287
// Function ID: 16288
// Dependencies: [16266]

// Module 16287
import _mod16266 from "module_16266" /* 16266 */;

const tmp = _mod16266.navigator && _mod16266.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
