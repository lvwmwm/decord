// Module ID: 16744
// Function ID: 16745
// Dependencies: [16719]

// Module 16744
import _mod16719 from "module_16719" /* 16719 */;

let fn;
if (_mod16719) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
