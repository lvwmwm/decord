// Module ID: 1311
// Function ID: 1312
// Dependencies: [1312, 1313, 1315, 1316]

// Module 1311
import bind from "bind" /* 1313 */;
import _mod1315 from "module_1315" /* 1315 */;
import _mod1316 from "module_1316" /* 1316 */;
import apply_mod from "module_1312" /* 1312 */;

let apply = apply_mod;
if (!apply) {
  const _module1 = bind;
  const call = _module1.call;
  const _module2 = _mod1315;
  apply = call(_module2, _mod1316);
}

export default apply;
