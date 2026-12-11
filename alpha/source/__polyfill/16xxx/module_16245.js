// Module ID: 16245
// Function ID: 16246
// Dependencies: [16246]

// Module 16245
import module_16246_mod from "module_16246" /* 16246 */;

const call = prototype.call;
let module_16246 = module_16246_mod;
if (module_16246) {
  const bind = prototype.bind;
  module_16246 = bind.bind(call, call);
}
if (!module_16246) {
  module_16246 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16246;
