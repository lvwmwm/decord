// Module ID: 15821
// Function ID: 15822
// Dependencies: [15805, 15822]

// Module 15821
import _mod15805 from "module_15805" /* 15805 */;
import _mod15822 from "module_15822" /* 15822 */;

let closure_2 = _mod15805({}.hasOwnProperty);
const tmp = Object.hasOwn || (function hasOwn(arg0, arg1) {
  return closure_2(_mod15822(arg0), arg1);
});

export default tmp;
