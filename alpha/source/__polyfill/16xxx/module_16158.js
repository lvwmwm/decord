// Module ID: 16158
// Function ID: 16159
// Dependencies: [16159]

// Module 16158
import module_16159_mod from "module_16159" /* 16159 */;

const call = prototype.call;
let module_16159 = module_16159_mod;
if (module_16159) {
  const bind = prototype.bind;
  module_16159 = bind.bind(call, call);
}
if (!module_16159) {
  module_16159 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16159;
