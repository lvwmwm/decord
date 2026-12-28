// Module ID: 16739
// Function ID: 16740
// Dependencies: [16740]

// Module 16739
import module_16740_mod from "module_16740" /* 16740 */;

const call = prototype.call;
let module_16740 = module_16740_mod;
if (module_16740) {
  const bind = prototype.bind;
  module_16740 = bind.bind(call, call);
}
if (!module_16740) {
  module_16740 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16740;
