// Module ID: 15781
// Function ID: 15782
// Dependencies: [15747, 15768, 15782, 15792, 15793]

// Module 15781
import _mod15747 from "module_15747" /* 15747 */;
import _mod15768 from "module_15768" /* 15768 */;
import f2 from "f" /* 15782 */;
import _mod15792 from "module_15792" /* 15792 */;
import _mod15793 from "module_15793" /* 15793 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod15792(arg0));
  const f = _mod15793.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod15747([].concat);
_mod15768("Reflect", "ownKeys") || ownKeys;

export default _mod15768("Reflect", "ownKeys") || ownKeys;
