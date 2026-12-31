// Module ID: 16888
// Function ID: 16889
// Dependencies: [16867]

// Module 16888
import _mod16867 from "module_16867" /* 16867 */;

const tmp = _mod16867.navigator && _mod16867.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
