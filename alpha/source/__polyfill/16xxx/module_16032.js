// Module ID: 16032
// Function ID: 16033
// Dependencies: [16011]

// Module 16032
import _mod16011 from "module_16011" /* 16011 */;

const tmp = _mod16011.navigator && _mod16011.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
