// Module ID: 16764
// Function ID: 16765
// Dependencies: [16730, 16751, 16765, 16775, 16776]

// Module 16764
import _mod16730 from "module_16730" /* 16730 */;
import _mod16751 from "module_16751" /* 16751 */;
import f2 from "f" /* 16765 */;
import _mod16775 from "module_16775" /* 16775 */;
import _mod16776 from "module_16776" /* 16776 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16775(arg0));
  const f = _mod16776.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16730([].concat);
_mod16751("Reflect", "ownKeys") || ownKeys;

export default _mod16751("Reflect", "ownKeys") || ownKeys;
