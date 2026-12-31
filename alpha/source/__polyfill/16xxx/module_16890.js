// Module ID: 16890
// Function ID: 16891
// Dependencies: [16874, 16891]

// Module 16890
import _mod16874 from "module_16874" /* 16874 */;
import _mod16891 from "module_16891" /* 16891 */;

let closure_2 = _mod16874({}.hasOwnProperty);
const tmp = Object.hasOwn || (function hasOwn(arg0, arg1) {
  return closure_2(_mod16891(arg0), arg1);
});

export default tmp;
