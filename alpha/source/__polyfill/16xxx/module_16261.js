// Module ID: 16261
// Function ID: 16262
// Dependencies: [16227, 16248, 16262, 16272, 16273]

// Module 16261
import _mod16227 from "module_16227" /* 16227 */;
import _mod16248 from "module_16248" /* 16248 */;
import f2 from "f" /* 16262 */;
import _mod16272 from "module_16272" /* 16272 */;
import _mod16273 from "module_16273" /* 16273 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16272(arg0));
  const f = _mod16273.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16227([].concat);
_mod16248("Reflect", "ownKeys") || ownKeys;

export default _mod16248("Reflect", "ownKeys") || ownKeys;
