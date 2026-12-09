// Module ID: 16185
// Function ID: 16186
// Dependencies: [16186]

// Module 16185
import module_16186_mod from "module_16186" /* 16186 */;

const call = prototype.call;
let module_16186 = module_16186_mod;
if (module_16186) {
  const bind = prototype.bind;
  module_16186 = bind.bind(call, call);
}
if (!module_16186) {
  module_16186 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16186;
