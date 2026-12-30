// Module ID: 16879
// Function ID: 16880
// Dependencies: [16854]

// Module 16879
import _mod16854 from "module_16854" /* 16854 */;

let fn;
if (_mod16854) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
