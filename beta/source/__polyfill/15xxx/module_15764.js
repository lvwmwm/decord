// Module ID: 15764
// Function ID: 15765
// Dependencies: [15748, 15765]

// Module 15764
import _mod15748 from "module_15748" /* 15748 */;
import _mod15765 from "module_15765" /* 15765 */;

let closure_2 = _mod15748({}.hasOwnProperty);
const tmp = Object.hasOwn || (function hasOwn(arg0, arg1) {
  return closure_2(_mod15765(arg0), arg1);
});

export default tmp;
