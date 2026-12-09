// Module ID: 15805
// Function ID: 15806
// Dependencies: [15806]

// Module 15805
import module_15806_mod from "module_15806" /* 15806 */;

const call = prototype.call;
let module_15806 = module_15806_mod;
if (module_15806) {
  const bind = prototype.bind;
  module_15806 = bind.bind(call, call);
}
if (!module_15806) {
  module_15806 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_15806;
