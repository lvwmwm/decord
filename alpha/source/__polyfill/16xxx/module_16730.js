// Module ID: 16730
// Function ID: 16731
// Dependencies: [16731]

// Module 16730
import module_16731_mod from "module_16731" /* 16731 */;

const call = prototype.call;
let module_16731 = module_16731_mod;
if (module_16731) {
  const bind = prototype.bind;
  module_16731 = bind.bind(call, call);
}
if (!module_16731) {
  module_16731 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16731;
