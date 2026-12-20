// Module ID: 16624
// Function ID: 16625
// Dependencies: [16590, 16611, 16625, 16635, 16636]

// Module 16624
import _mod16590 from "module_16590" /* 16590 */;
import _mod16611 from "module_16611" /* 16611 */;
import f2 from "f" /* 16625 */;
import _mod16635 from "module_16635" /* 16635 */;
import _mod16636 from "module_16636" /* 16636 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16635(arg0));
  const f = _mod16636.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16590([].concat);
_mod16611("Reflect", "ownKeys") || ownKeys;

export default _mod16611("Reflect", "ownKeys") || ownKeys;
