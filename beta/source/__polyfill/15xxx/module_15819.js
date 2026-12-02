// Module ID: 15819
// Function ID: 15820
// Dependencies: [15798]

// Module 15819
import _mod15798 from "module_15798" /* 15798 */;

const tmp = _mod15798.navigator && _mod15798.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
