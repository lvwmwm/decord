// Module ID: 16253
// Function ID: 16254
// Dependencies: [16228]

// Module 16253
import _mod16228 from "module_16228" /* 16228 */;

let fn;
if (_mod16228) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
