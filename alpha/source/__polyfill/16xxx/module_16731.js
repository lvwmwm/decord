// Module ID: 16731
// Function ID: 16732
// Dependencies: [16732]

// Module 16731
import module_16732_mod from "module_16732" /* 16732 */;

const call = prototype.call;
let module_16732 = module_16732_mod;
if (module_16732) {
  const bind = prototype.bind;
  module_16732 = bind.bind(call, call);
}
if (!module_16732) {
  module_16732 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16732;
