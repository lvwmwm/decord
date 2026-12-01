// Module ID: 15761
// Function ID: 15762
// Dependencies: [15740]

// Module 15761
import _mod15740 from "module_15740" /* 15740 */;

const tmp = _mod15740.navigator && _mod15740.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
