// Module ID: 15975
// Function ID: 15976
// Dependencies: [15950]

// Module 15975
import _mod15950 from "module_15950" /* 15950 */;

let fn;
if (_mod15950) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
