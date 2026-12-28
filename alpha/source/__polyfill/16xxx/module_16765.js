// Module ID: 16765
// Function ID: 16766
// Dependencies: [16740]

// Module 16765
import _mod16740 from "module_16740" /* 16740 */;

let fn;
if (_mod16740) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
