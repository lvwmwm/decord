// Module ID: 15763
// Function ID: 15764
// Dependencies: [15747, 15764]

// Module 15763
import _mod15747 from "module_15747" /* 15747 */;
import _mod15764 from "module_15764" /* 15764 */;

let closure_2 = _mod15747({}.hasOwnProperty);
const tmp = Object.hasOwn || (function hasOwn(arg0, arg1) {
  return closure_2(_mod15764(arg0), arg1);
});

export default tmp;
