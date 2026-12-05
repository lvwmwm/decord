// Module ID: 16018
// Function ID: 16019
// Dependencies: [16019]

// Module 16018
import module_16019_mod from "module_16019" /* 16019 */;

const call = prototype.call;
let module_16019 = module_16019_mod;
if (module_16019) {
  const bind = prototype.bind;
  module_16019 = bind.bind(call, call);
}
if (!module_16019) {
  module_16019 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16019;
