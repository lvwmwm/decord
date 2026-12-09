// Module ID: 16201
// Function ID: 16202
// Dependencies: [16185, 16202]

// Module 16201
import _mod16185 from "module_16185" /* 16185 */;
import _mod16202 from "module_16202" /* 16202 */;

let closure_2 = _mod16185({}.hasOwnProperty);
const tmp = Object.hasOwn || (function hasOwn(arg0, arg1) {
  return closure_2(_mod16202(arg0), arg1);
});

export default tmp;
