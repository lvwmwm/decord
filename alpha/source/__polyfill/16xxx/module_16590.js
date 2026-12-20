// Module ID: 16590
// Function ID: 16591
// Dependencies: [16591]

// Module 16590
import module_16591_mod from "module_16591" /* 16591 */;

const call = prototype.call;
let module_16591 = module_16591_mod;
if (module_16591) {
  const bind = prototype.bind;
  module_16591 = bind.bind(call, call);
}
if (!module_16591) {
  module_16591 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16591;
