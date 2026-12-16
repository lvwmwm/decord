// Module ID: 16160
// Function ID: 16161
// Dependencies: [16139]

// Module 16160
import _mod16139 from "module_16139" /* 16139 */;

const tmp = _mod16139.navigator && _mod16139.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
