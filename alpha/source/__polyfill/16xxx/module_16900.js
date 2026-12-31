// Module ID: 16900
// Function ID: 16901
// Dependencies: [16875]

// Module 16900
import _mod16875 from "module_16875" /* 16875 */;

let fn;
if (_mod16875) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
