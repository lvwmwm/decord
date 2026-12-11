// Module ID: 16241
// Function ID: 16242
// Dependencies: [16220]

// Module 16241
import _mod16220 from "module_16220" /* 16220 */;

const tmp = _mod16220.navigator && _mod16220.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
