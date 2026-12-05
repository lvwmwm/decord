// Module ID: 16105
// Function ID: 16106
// Dependencies: [16089, 16106]

// Module 16105
import _mod16089 from "module_16089" /* 16089 */;
import _mod16106 from "module_16106" /* 16106 */;

let closure_2 = _mod16089({}.hasOwnProperty);
const tmp = Object.hasOwn || (function hasOwn(arg0, arg1) {
  return closure_2(_mod16106(arg0), arg1);
});

export default tmp;
