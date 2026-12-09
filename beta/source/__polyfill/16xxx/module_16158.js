// Module ID: 16158
// Function ID: 16159
// Dependencies: [16137]

// Module 16158
import _mod16137 from "module_16137" /* 16137 */;

const tmp = _mod16137.navigator && _mod16137.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
