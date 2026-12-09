// Module ID: 15831
// Function ID: 15832
// Dependencies: [15806]

// Module 15831
import _mod15806 from "module_15806" /* 15806 */;

let fn;
if (_mod15806) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
