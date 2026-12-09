// Module ID: 16219
// Function ID: 16220
// Dependencies: [16185, 16206, 16220, 16230, 16231]

// Module 16219
import _mod16185 from "module_16185" /* 16185 */;
import _mod16206 from "module_16206" /* 16206 */;
import f2 from "f" /* 16220 */;
import _mod16230 from "module_16230" /* 16230 */;
import _mod16231 from "module_16231" /* 16231 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16230(arg0));
  const f = _mod16231.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16185([].concat);
_mod16206("Reflect", "ownKeys") || ownKeys;

export default _mod16206("Reflect", "ownKeys") || ownKeys;
