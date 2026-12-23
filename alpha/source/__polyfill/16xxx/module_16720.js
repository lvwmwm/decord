// Module ID: 16720
// Function ID: 16721
// Dependencies: [16721]

// Module 16720
import module_16721_mod from "module_16721" /* 16721 */;

const call = prototype.call;
let module_16721 = module_16721_mod;
if (module_16721) {
  const bind = prototype.bind;
  module_16721 = bind.bind(call, call);
}
if (!module_16721) {
  module_16721 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16721;
