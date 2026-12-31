// Module ID: 16874
// Function ID: 16875
// Dependencies: [16875]

// Module 16874
import module_16875_mod from "module_16875" /* 16875 */;

const call = prototype.call;
let module_16875 = module_16875_mod;
if (module_16875) {
  const bind = prototype.bind;
  module_16875 = bind.bind(call, call);
}
if (!module_16875) {
  module_16875 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16875;
