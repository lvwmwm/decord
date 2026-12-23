// Module ID: 16718
// Function ID: 16719
// Dependencies: [16719]

// Module 16718
import module_16719_mod from "module_16719" /* 16719 */;

const call = prototype.call;
let module_16719 = module_16719_mod;
if (module_16719) {
  const bind = prototype.bind;
  module_16719 = bind.bind(call, call);
}
if (!module_16719) {
  module_16719 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16719;
