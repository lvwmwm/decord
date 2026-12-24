// Module ID: 16756
// Function ID: 16757
// Dependencies: [16731]

// Module 16756
import _mod16731 from "module_16731" /* 16731 */;

let fn;
if (_mod16731) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
