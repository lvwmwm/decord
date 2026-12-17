// Module ID: 16433
// Function ID: 16434
// Dependencies: [16408]

// Module 16433
import _mod16408 from "module_16408" /* 16408 */;

let fn;
if (_mod16408) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
