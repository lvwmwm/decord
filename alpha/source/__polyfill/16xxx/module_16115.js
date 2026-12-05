// Module ID: 16115
// Function ID: 16116
// Dependencies: [16090]

// Module 16115
import _mod16090 from "module_16090" /* 16090 */;

let fn;
if (_mod16090) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
