// Module ID: 16755
// Function ID: 16756
// Dependencies: [16739, 16756]

// Module 16755
import _mod16739 from "module_16739" /* 16739 */;
import _mod16756 from "module_16756" /* 16756 */;

let closure_2 = _mod16739({}.hasOwnProperty);
const tmp = Object.hasOwn || (function hasOwn(arg0, arg1) {
  return closure_2(_mod16756(arg0), arg1);
});

export default tmp;
