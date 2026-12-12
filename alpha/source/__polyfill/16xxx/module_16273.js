// Module ID: 16273
// Function ID: 16274
// Dependencies: [16274]

// Module 16273
import module_16274_mod from "module_16274" /* 16274 */;

const call = prototype.call;
let module_16274 = module_16274_mod;
if (module_16274) {
  const bind = prototype.bind;
  module_16274 = bind.bind(call, call);
}
if (!module_16274) {
  module_16274 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16274;
