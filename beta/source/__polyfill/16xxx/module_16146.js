// Module ID: 16146
// Function ID: 16147
// Dependencies: [16147]

// Module 16146
import module_16147_mod from "module_16147" /* 16147 */;

const call = prototype.call;
let module_16147 = module_16147_mod;
if (module_16147) {
  const bind = prototype.bind;
  module_16147 = bind.bind(call, call);
}
if (!module_16147) {
  module_16147 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16147;
