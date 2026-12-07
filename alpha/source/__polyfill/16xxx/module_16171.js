// Module ID: 16171
// Function ID: 16172
// Dependencies: [16146]

// Module 16171
import _mod16146 from "module_16146" /* 16146 */;

let fn;
if (_mod16146) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
