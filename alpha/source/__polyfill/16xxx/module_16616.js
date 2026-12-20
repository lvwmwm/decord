// Module ID: 16616
// Function ID: 16617
// Dependencies: [16591]

// Module 16616
import _mod16591 from "module_16591" /* 16591 */;

let fn;
if (_mod16591) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
