// Module ID: 16089
// Function ID: 16090
// Dependencies: [16090]

// Module 16089
import module_16090_mod from "module_16090" /* 16090 */;

const call = prototype.call;
let module_16090 = module_16090_mod;
if (module_16090) {
  const bind = prototype.bind;
  module_16090 = bind.bind(call, call);
}
if (!module_16090) {
  module_16090 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16090;
