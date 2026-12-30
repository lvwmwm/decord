// Module ID: 16853
// Function ID: 16854
// Dependencies: [16854]

// Module 16853
import module_16854_mod from "module_16854" /* 16854 */;

const call = prototype.call;
let module_16854 = module_16854_mod;
if (module_16854) {
  const bind = prototype.bind;
  module_16854 = bind.bind(call, call);
}
if (!module_16854) {
  module_16854 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16854;
