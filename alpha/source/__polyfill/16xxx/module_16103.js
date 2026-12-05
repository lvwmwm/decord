// Module ID: 16103
// Function ID: 16104
// Dependencies: [16082]

// Module 16103
import _mod16082 from "module_16082" /* 16082 */;

const tmp = _mod16082.navigator && _mod16082.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
