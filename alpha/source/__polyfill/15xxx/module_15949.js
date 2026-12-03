// Module ID: 15949
// Function ID: 15950
// Dependencies: [15950]

// Module 15949
import module_15950_mod from "module_15950" /* 15950 */;

const call = prototype.call;
let module_15950 = module_15950_mod;
if (module_15950) {
  const bind = prototype.bind;
  module_15950 = bind.bind(call, call);
}
if (!module_15950) {
  module_15950 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_15950;
