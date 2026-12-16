// Module ID: 16366
// Function ID: 16367
// Dependencies: [16367]

// Module 16366
import module_16367_mod from "module_16367" /* 16367 */;

const call = prototype.call;
let module_16367 = module_16367_mod;
if (module_16367) {
  const bind = prototype.bind;
  module_16367 = bind.bind(call, call);
}
if (!module_16367) {
  module_16367 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16367;
