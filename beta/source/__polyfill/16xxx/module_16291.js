// Module ID: 16291
// Function ID: 16292
// Dependencies: [16270]

// Module 16291
import _mod16270 from "module_16270" /* 16270 */;

const tmp = _mod16270.navigator && _mod16270.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
