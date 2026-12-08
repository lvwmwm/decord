// Module ID: 16192
// Function ID: 16193
// Dependencies: [16158, 16179, 16193, 16203, 16204]

// Module 16192
import _mod16158 from "module_16158" /* 16158 */;
import _mod16179 from "module_16179" /* 16179 */;
import f2 from "f" /* 16193 */;
import _mod16203 from "module_16203" /* 16203 */;
import _mod16204 from "module_16204" /* 16204 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16203(arg0));
  const f = _mod16204.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16158([].concat);
_mod16179("Reflect", "ownKeys") || ownKeys;

export default _mod16179("Reflect", "ownKeys") || ownKeys;
