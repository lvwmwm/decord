// Module ID: 16734
// Function ID: 16735
// Dependencies: [16713]

// Module 16734
import _mod16713 from "module_16713" /* 16713 */;

const tmp = _mod16713.navigator && _mod16713.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
