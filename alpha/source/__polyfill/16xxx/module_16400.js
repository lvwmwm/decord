// Module ID: 16400
// Function ID: 16401
// Dependencies: [16366, 16387, 16401, 16411, 16412]

// Module 16400
import _mod16366 from "module_16366" /* 16366 */;
import _mod16387 from "module_16387" /* 16387 */;
import f2 from "f" /* 16401 */;
import _mod16411 from "module_16411" /* 16411 */;
import _mod16412 from "module_16412" /* 16412 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16411(arg0));
  const f = _mod16412.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16366([].concat);
_mod16387("Reflect", "ownKeys") || ownKeys;

export default _mod16387("Reflect", "ownKeys") || ownKeys;
