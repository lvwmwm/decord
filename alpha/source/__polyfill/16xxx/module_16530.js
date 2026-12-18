// Module ID: 16530
// Function ID: 16531
// Dependencies: [16531]

// Module 16530
import module_16531_mod from "module_16531" /* 16531 */;

const call = prototype.call;
let module_16531 = module_16531_mod;
if (module_16531) {
  const bind = prototype.bind;
  module_16531 = bind.bind(call, call);
}
if (!module_16531) {
  module_16531 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16531;
