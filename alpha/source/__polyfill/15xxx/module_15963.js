// Module ID: 15963
// Function ID: 15964
// Dependencies: [15942]

// Module 15963
import _mod15942 from "module_15942" /* 15942 */;

const tmp = _mod15942.navigator && _mod15942.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
