// Module ID: 1310
// Function ID: 1311
// Dependencies: [1311, 1312, 1314, 1315]

// Module 1310
import bind from "bind" /* 1312 */;
import _mod1314 from "module_1314" /* 1314 */;
import _mod1315 from "module_1315" /* 1315 */;
import apply_mod from "module_1311" /* 1311 */;

let apply = apply_mod;
if (!apply) {
  const _module1 = bind;
  const call = _module1.call;
  const _module2 = _mod1314;
  apply = call(_module2, _mod1315);
}

export default apply;
