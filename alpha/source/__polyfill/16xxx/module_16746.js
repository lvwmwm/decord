// Module ID: 16746
// Function ID: 16747
// Dependencies: [16721]

// Module 16746
import _mod16721 from "module_16721" /* 16721 */;

let fn;
if (_mod16721) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
