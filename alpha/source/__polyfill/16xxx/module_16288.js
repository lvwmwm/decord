// Module ID: 16288
// Function ID: 16289
// Dependencies: [16267]

// Module 16288
import _mod16267 from "module_16267" /* 16267 */;

const tmp = _mod16267.navigator && _mod16267.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
