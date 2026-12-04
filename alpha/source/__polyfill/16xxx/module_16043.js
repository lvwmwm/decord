// Module ID: 16043
// Function ID: 16044
// Dependencies: [16018]

// Module 16043
import _mod16018 from "module_16018" /* 16018 */;

let fn;
if (_mod16018) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
