// Module ID: 16441
// Function ID: 16442
// Dependencies: [16407, 16428, 16442, 16452, 16453]

// Module 16441
import _mod16407 from "module_16407" /* 16407 */;
import _mod16428 from "module_16428" /* 16428 */;
import f2 from "f" /* 16442 */;
import _mod16452 from "module_16452" /* 16452 */;
import _mod16453 from "module_16453" /* 16453 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16452(arg0));
  const f = _mod16453.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16407([].concat);
_mod16428("Reflect", "ownKeys") || ownKeys;

export default _mod16428("Reflect", "ownKeys") || ownKeys;
