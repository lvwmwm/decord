// Module ID: 16888
// Function ID: 16889
// Dependencies: [16889]

// Module 16888
import module_16889_mod from "module_16889" /* 16889 */;

const call = prototype.call;
let module_16889 = module_16889_mod;
if (module_16889) {
  const bind = prototype.bind;
  module_16889 = bind.bind(call, call);
}
if (!module_16889) {
  module_16889 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16889;
