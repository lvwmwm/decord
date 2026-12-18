// Module ID: 16556
// Function ID: 16557
// Dependencies: [16531]

// Module 16556
import _mod16531 from "module_16531" /* 16531 */;

let fn;
if (_mod16531) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
