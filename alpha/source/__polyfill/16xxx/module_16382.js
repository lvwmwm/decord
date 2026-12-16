// Module ID: 16382
// Function ID: 16383
// Dependencies: [16361]

// Module 16382
import _mod16361 from "module_16361" /* 16361 */;

const tmp = _mod16361.navigator && _mod16361.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
