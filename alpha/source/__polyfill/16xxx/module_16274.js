// Module ID: 16274
// Function ID: 16275
// Dependencies: [16275]

// Module 16274
import module_16275_mod from "module_16275" /* 16275 */;

const call = prototype.call;
let module_16275 = module_16275_mod;
if (module_16275) {
  const bind = prototype.bind;
  module_16275 = bind.bind(call, call);
}
if (!module_16275) {
  module_16275 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16275;
