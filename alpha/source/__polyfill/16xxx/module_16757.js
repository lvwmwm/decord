// Module ID: 16757
// Function ID: 16758
// Dependencies: [16732]

// Module 16757
import _mod16732 from "module_16732" /* 16732 */;

let fn;
if (_mod16732) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
