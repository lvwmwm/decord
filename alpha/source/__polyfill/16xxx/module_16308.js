// Module ID: 16308
// Function ID: 16309
// Dependencies: [16274, 16295, 16309, 16319, 16320]

// Module 16308
import _mod16274 from "module_16274" /* 16274 */;
import _mod16295 from "module_16295" /* 16295 */;
import f2 from "f" /* 16309 */;
import _mod16319 from "module_16319" /* 16319 */;
import _mod16320 from "module_16320" /* 16320 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16319(arg0));
  const f = _mod16320.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16274([].concat);
_mod16295("Reflect", "ownKeys") || ownKeys;

export default _mod16295("Reflect", "ownKeys") || ownKeys;
