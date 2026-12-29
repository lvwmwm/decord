// Module ID: 16816
// Function ID: 16817
// Dependencies: [16791]

// Module 16816
import _mod16791 from "module_16791" /* 16791 */;

let fn;
if (_mod16791) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
