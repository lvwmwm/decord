// Module ID: 16744
// Function ID: 16745
// Dependencies: [16723]

// Module 16744
import _mod16723 from "module_16723" /* 16723 */;

const tmp = _mod16723.navigator && _mod16723.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
