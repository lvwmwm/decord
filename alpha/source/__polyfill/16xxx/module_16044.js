// Module ID: 16044
// Function ID: 16045
// Dependencies: [16019]

// Module 16044
import _mod16019 from "module_16019" /* 16019 */;

let fn;
if (_mod16019) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
