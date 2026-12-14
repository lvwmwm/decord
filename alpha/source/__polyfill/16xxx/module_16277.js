// Module ID: 16277
// Function ID: 16278
// Dependencies: [16278]

// Module 16277
import module_16278_mod from "module_16278" /* 16278 */;

const call = prototype.call;
let module_16278 = module_16278_mod;
if (module_16278) {
  const bind = prototype.bind;
  module_16278 = bind.bind(call, call);
}
if (!module_16278) {
  module_16278 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16278;
