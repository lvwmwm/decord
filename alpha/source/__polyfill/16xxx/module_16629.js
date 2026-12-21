// Module ID: 16629
// Function ID: 16630
// Dependencies: [16595, 16616, 16630, 16640, 16641]

// Module 16629
import _mod16595 from "module_16595" /* 16595 */;
import _mod16616 from "module_16616" /* 16616 */;
import f2 from "f" /* 16630 */;
import _mod16640 from "module_16640" /* 16640 */;
import _mod16641 from "module_16641" /* 16641 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16640(arg0));
  const f = _mod16641.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16595([].concat);
_mod16616("Reflect", "ownKeys") || ownKeys;

export default _mod16616("Reflect", "ownKeys") || ownKeys;
