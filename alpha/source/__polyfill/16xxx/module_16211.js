// Module ID: 16211
// Function ID: 16212
// Dependencies: [16186]

// Module 16211
import _mod16186 from "module_16186" /* 16186 */;

let fn;
if (_mod16186) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
