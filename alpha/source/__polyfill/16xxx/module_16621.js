// Module ID: 16621
// Function ID: 16622
// Dependencies: [16596]

// Module 16621
import _mod16596 from "module_16596" /* 16596 */;

let fn;
if (_mod16596) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
