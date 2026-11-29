// Module ID: 15773
// Function ID: 15774
// Dependencies: [15748]

// Module 15773
import _mod15748 from "module_15748" /* 15748 */;

let fn;
if (_mod15748) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
