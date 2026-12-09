// Module ID: 16144
// Function ID: 16145
// Dependencies: [16145]

// Module 16144
import module_16145_mod from "module_16145" /* 16145 */;

const call = prototype.call;
let module_16145 = module_16145_mod;
if (module_16145) {
  const bind = prototype.bind;
  module_16145 = bind.bind(call, call);
}
if (!module_16145) {
  module_16145 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16145;
