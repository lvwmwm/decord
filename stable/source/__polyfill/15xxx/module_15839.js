// Module ID: 15839
// Function ID: 15840
// Dependencies: [15805, 15826, 15840, 15850, 15851]

// Module 15839
import _mod15805 from "module_15805" /* 15805 */;
import _mod15826 from "module_15826" /* 15826 */;
import f2 from "f" /* 15840 */;
import _mod15850 from "module_15850" /* 15850 */;
import _mod15851 from "module_15851" /* 15851 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod15850(arg0));
  const f = _mod15851.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod15805([].concat);
_mod15826("Reflect", "ownKeys") || ownKeys;

export default _mod15826("Reflect", "ownKeys") || ownKeys;
