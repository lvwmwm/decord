// Module ID: 16368
// Function ID: 16369
// Dependencies: [16369]

// Module 16368
import module_16369_mod from "module_16369" /* 16369 */;

const call = prototype.call;
let module_16369 = module_16369_mod;
if (module_16369) {
  const bind = prototype.bind;
  module_16369 = bind.bind(call, call);
}
if (!module_16369) {
  module_16369 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16369;
