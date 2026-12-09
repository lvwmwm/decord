// Module ID: 16170
// Function ID: 16171
// Dependencies: [16145]

// Module 16170
import _mod16145 from "module_16145" /* 16145 */;

let fn;
if (_mod16145) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
