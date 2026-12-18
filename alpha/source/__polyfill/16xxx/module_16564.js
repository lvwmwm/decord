// Module ID: 16564
// Function ID: 16565
// Dependencies: [16530, 16551, 16565, 16575, 16576]

// Module 16564
import _mod16530 from "module_16530" /* 16530 */;
import _mod16551 from "module_16551" /* 16551 */;
import f2 from "f" /* 16565 */;
import _mod16575 from "module_16575" /* 16575 */;
import _mod16576 from "module_16576" /* 16576 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16575(arg0));
  const f = _mod16576.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16530([].concat);
_mod16551("Reflect", "ownKeys") || ownKeys;

export default _mod16551("Reflect", "ownKeys") || ownKeys;
