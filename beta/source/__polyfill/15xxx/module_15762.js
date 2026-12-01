// Module ID: 15762
// Function ID: 15763
// Dependencies: [15741]

// Module 15762
import _mod15741 from "module_15741" /* 15741 */;

const tmp = _mod15741.navigator && _mod15741.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
