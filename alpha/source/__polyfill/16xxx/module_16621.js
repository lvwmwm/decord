// Module ID: 16621
// Function ID: 16622
// Dependencies: [16587, 16608, 16622, 16632, 16633]

// Module 16621
import _mod16587 from "module_16587" /* 16587 */;
import _mod16608 from "module_16608" /* 16608 */;
import f2 from "f" /* 16622 */;
import _mod16632 from "module_16632" /* 16632 */;
import _mod16633 from "module_16633" /* 16633 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16632(arg0));
  const f = _mod16633.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16587([].concat);
_mod16608("Reflect", "ownKeys") || ownKeys;

export default _mod16608("Reflect", "ownKeys") || ownKeys;
