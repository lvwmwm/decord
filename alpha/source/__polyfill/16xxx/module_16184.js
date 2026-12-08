// Module ID: 16184
// Function ID: 16185
// Dependencies: [16159]

// Module 16184
import _mod16159 from "module_16159" /* 16159 */;

let fn;
if (_mod16159) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
