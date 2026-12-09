// Module ID: 1308
// Function ID: 1309
// Dependencies: [1309, 1310, 1312, 1313]

// Module 1308
import bind from "bind" /* 1310 */;
import _mod1312 from "module_1312" /* 1312 */;
import _mod1313 from "module_1313" /* 1313 */;
import apply_mod from "module_1309" /* 1309 */;

let apply = apply_mod;
if (!apply) {
  const _module1 = bind;
  const call = _module1.call;
  const _module2 = _mod1312;
  apply = call(_module2, _mod1313);
}

export default apply;
