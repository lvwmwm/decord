// Module ID: 16753
// Function ID: 16754
// Dependencies: [16732]

// Module 16753
import _mod16732 from "module_16732" /* 16732 */;

const tmp = _mod16732.navigator && _mod16732.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
