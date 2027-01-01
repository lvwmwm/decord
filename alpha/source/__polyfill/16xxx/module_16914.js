// Module ID: 16914
// Function ID: 16915
// Dependencies: [16889]

// Module 16914
import _mod16889 from "module_16889" /* 16889 */;

let fn;
if (_mod16889) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
