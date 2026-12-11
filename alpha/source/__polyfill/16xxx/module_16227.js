// Module ID: 16227
// Function ID: 16228
// Dependencies: [16228]

// Module 16227
import module_16228_mod from "module_16228" /* 16228 */;

const call = prototype.call;
let module_16228 = module_16228_mod;
if (module_16228) {
  const bind = prototype.bind;
  module_16228 = bind.bind(call, call);
}
if (!module_16228) {
  module_16228 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16228;
