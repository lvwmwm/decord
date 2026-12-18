// Module ID: 16303
// Function ID: 16304
// Dependencies: [16278]

// Module 16303
import _mod16278 from "module_16278" /* 16278 */;

let fn;
if (_mod16278) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
