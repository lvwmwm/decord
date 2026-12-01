// Module ID: 15748
// Function ID: 15749
// Dependencies: [15749]

// Module 15748
import module_15749_mod from "module_15749" /* 15749 */;

const call = prototype.call;
let module_15749 = module_15749_mod;
if (module_15749) {
  const bind = prototype.bind;
  module_15749 = bind.bind(call, call);
}
if (!module_15749) {
  module_15749 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_15749;
