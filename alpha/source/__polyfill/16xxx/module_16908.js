// Module ID: 16908
// Function ID: 16909
// Dependencies: [16874, 16895, 16909, 16919, 16920]

// Module 16908
import _mod16874 from "module_16874" /* 16874 */;
import _mod16895 from "module_16895" /* 16895 */;
import f2 from "f" /* 16909 */;
import _mod16919 from "module_16919" /* 16919 */;
import _mod16920 from "module_16920" /* 16920 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16919(arg0));
  const f = _mod16920.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16874([].concat);
_mod16895("Reflect", "ownKeys") || ownKeys;

export default _mod16895("Reflect", "ownKeys") || ownKeys;
