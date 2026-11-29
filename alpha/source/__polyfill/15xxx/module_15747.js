// Module ID: 15747
// Function ID: 15748
// Dependencies: [15748]

// Module 15747
import module_15748_mod from "module_15748" /* 15748 */;

const call = prototype.call;
let module_15748 = module_15748_mod;
if (module_15748) {
  const bind = prototype.bind;
  module_15748 = bind.bind(call, call);
}
if (!module_15748) {
  module_15748 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_15748;
