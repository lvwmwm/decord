// Module ID: 16259
// Function ID: 16260
// Dependencies: [16238]

// Module 16259
import _mod16238 from "module_16238" /* 16238 */;

const tmp = _mod16238.navigator && _mod16238.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
