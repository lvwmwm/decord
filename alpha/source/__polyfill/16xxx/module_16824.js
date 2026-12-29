// Module ID: 16824
// Function ID: 16825
// Dependencies: [16790, 16811, 16825, 16835, 16836]

// Module 16824
import _mod16790 from "module_16790" /* 16790 */;
import _mod16811 from "module_16811" /* 16811 */;
import f2 from "f" /* 16825 */;
import _mod16835 from "module_16835" /* 16835 */;
import _mod16836 from "module_16836" /* 16836 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16835(arg0));
  const f = _mod16836.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16790([].concat);
_mod16811("Reflect", "ownKeys") || ownKeys;

export default _mod16811("Reflect", "ownKeys") || ownKeys;
