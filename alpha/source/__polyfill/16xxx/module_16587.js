// Module ID: 16587
// Function ID: 16588
// Dependencies: [16588]

// Module 16587
import module_16588_mod from "module_16588" /* 16588 */;

const call = prototype.call;
let module_16588 = module_16588_mod;
if (module_16588) {
  const bind = prototype.bind;
  module_16588 = bind.bind(call, call);
}
if (!module_16588) {
  module_16588 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16588;
