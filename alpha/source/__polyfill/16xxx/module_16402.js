// Module ID: 16402
// Function ID: 16403
// Dependencies: [16368, 16389, 16403, 16413, 16414]

// Module 16402
import _mod16368 from "module_16368" /* 16368 */;
import _mod16389 from "module_16389" /* 16389 */;
import f2 from "f" /* 16403 */;
import _mod16413 from "module_16413" /* 16413 */;
import _mod16414 from "module_16414" /* 16414 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16413(arg0));
  const f = _mod16414.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16368([].concat);
_mod16389("Reflect", "ownKeys") || ownKeys;

export default _mod16389("Reflect", "ownKeys") || ownKeys;
