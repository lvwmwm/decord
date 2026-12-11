// Module ID: 16279
// Function ID: 16280
// Dependencies: [16245, 16266, 16280, 16290, 16291]

// Module 16279
import _mod16245 from "module_16245" /* 16245 */;
import _mod16266 from "module_16266" /* 16266 */;
import f2 from "f" /* 16280 */;
import _mod16290 from "module_16290" /* 16290 */;
import _mod16291 from "module_16291" /* 16291 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16290(arg0));
  const f = _mod16291.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16245([].concat);
_mod16266("Reflect", "ownKeys") || ownKeys;

export default _mod16266("Reflect", "ownKeys") || ownKeys;
