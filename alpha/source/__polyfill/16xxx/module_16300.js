// Module ID: 16300
// Function ID: 16301
// Dependencies: [16275]

// Module 16300
import _mod16275 from "module_16275" /* 16275 */;

let fn;
if (_mod16275) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
