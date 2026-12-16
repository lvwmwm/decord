// Module ID: 16394
// Function ID: 16395
// Dependencies: [16369]

// Module 16394
import _mod16369 from "module_16369" /* 16369 */;

let fn;
if (_mod16369) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
