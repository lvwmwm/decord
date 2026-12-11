// Module ID: 16271
// Function ID: 16272
// Dependencies: [16246]

// Module 16271
import _mod16246 from "module_16246" /* 16246 */;

let fn;
if (_mod16246) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
