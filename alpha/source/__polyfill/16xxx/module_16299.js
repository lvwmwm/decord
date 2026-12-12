// Module ID: 16299
// Function ID: 16300
// Dependencies: [16274]

// Module 16299
import _mod16274 from "module_16274" /* 16274 */;

let fn;
if (_mod16274) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
