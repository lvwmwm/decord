// Module ID: 16123
// Function ID: 16124
// Dependencies: [16089, 16110, 16124, 16134, 16135]

// Module 16123
import _mod16089 from "module_16089" /* 16089 */;
import _mod16110 from "module_16110" /* 16110 */;
import f2 from "f" /* 16124 */;
import _mod16134 from "module_16134" /* 16134 */;
import _mod16135 from "module_16135" /* 16135 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16134(arg0));
  const f = _mod16135.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16089([].concat);
_mod16110("Reflect", "ownKeys") || ownKeys;

export default _mod16110("Reflect", "ownKeys") || ownKeys;
