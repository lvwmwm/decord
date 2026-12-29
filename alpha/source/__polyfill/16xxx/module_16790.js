// Module ID: 16790
// Function ID: 16791
// Dependencies: [16791]

// Module 16790
import module_16791_mod from "module_16791" /* 16791 */;

const call = prototype.call;
let module_16791 = module_16791_mod;
if (module_16791) {
  const bind = prototype.bind;
  module_16791 = bind.bind(call, call);
}
if (!module_16791) {
  module_16791 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16791;
