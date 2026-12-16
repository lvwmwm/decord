// Module ID: 16392
// Function ID: 16393
// Dependencies: [16367]

// Module 16392
import _mod16367 from "module_16367" /* 16367 */;

let fn;
if (_mod16367) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
