// Module ID: 16172
// Function ID: 16173
// Dependencies: [16147]

// Module 16172
import _mod16147 from "module_16147" /* 16147 */;

let fn;
if (_mod16147) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
