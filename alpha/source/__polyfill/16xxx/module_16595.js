// Module ID: 16595
// Function ID: 16596
// Dependencies: [16596]

// Module 16595
import module_16596_mod from "module_16596" /* 16596 */;

const call = prototype.call;
let module_16596 = module_16596_mod;
if (module_16596) {
  const bind = prototype.bind;
  module_16596 = bind.bind(call, call);
}
if (!module_16596) {
  module_16596 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16596;
