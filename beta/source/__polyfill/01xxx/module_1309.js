// Module ID: 1309
// Function ID: 1310
// Dependencies: [1310, 1311, 1313, 1314]

// Module 1309
import bind from "bind" /* 1311 */;
import _mod1313 from "module_1313" /* 1313 */;
import _mod1314 from "module_1314" /* 1314 */;
import apply_mod from "module_1310" /* 1310 */;

let apply = apply_mod;
if (!apply) {
  const _module1 = bind;
  const call = _module1.call;
  const _module2 = _mod1313;
  apply = call(_module2, _mod1314);
}

export default apply;
