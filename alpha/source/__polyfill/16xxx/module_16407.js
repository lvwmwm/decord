// Module ID: 16407
// Function ID: 16408
// Dependencies: [16408]

// Module 16407
import module_16408_mod from "module_16408" /* 16408 */;

const call = prototype.call;
let module_16408 = module_16408_mod;
if (module_16408) {
  const bind = prototype.bind;
  module_16408 = bind.bind(call, call);
}
if (!module_16408) {
  module_16408 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16408;
