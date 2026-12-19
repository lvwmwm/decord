// Module ID: 16613
// Function ID: 16614
// Dependencies: [16588]

// Module 16613
import _mod16588 from "module_16588" /* 16588 */;

let fn;
if (_mod16588) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
