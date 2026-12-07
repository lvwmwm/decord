// Module ID: 16145
// Function ID: 16146
// Dependencies: [16146]

// Module 16145
import module_16146_mod from "module_16146" /* 16146 */;

const call = prototype.call;
let module_16146 = module_16146_mod;
if (module_16146) {
  const bind = prototype.bind;
  module_16146 = bind.bind(call, call);
}
if (!module_16146) {
  module_16146 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16146;
