// Module ID: 15774
// Function ID: 15775
// Dependencies: [15749]

// Module 15774
import _mod15749 from "module_15749" /* 15749 */;

let fn;
if (_mod15749) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
