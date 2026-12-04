// Module ID: 16017
// Function ID: 16018
// Dependencies: [16018]

// Module 16017
import module_16018_mod from "module_16018" /* 16018 */;

const call = prototype.call;
let module_16018 = module_16018_mod;
if (module_16018) {
  const bind = prototype.bind;
  module_16018 = bind.bind(call, call);
}
if (!module_16018) {
  module_16018 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16018;
