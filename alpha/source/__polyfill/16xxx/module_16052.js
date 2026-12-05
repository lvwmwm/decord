// Module ID: 16052
// Function ID: 16053
// Dependencies: [16018, 16039, 16053, 16063, 16064]

// Module 16052
import _mod16018 from "module_16018" /* 16018 */;
import _mod16039 from "module_16039" /* 16039 */;
import f2 from "f" /* 16053 */;
import _mod16063 from "module_16063" /* 16063 */;
import _mod16064 from "module_16064" /* 16064 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16063(arg0));
  const f = _mod16064.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16018([].concat);
_mod16039("Reflect", "ownKeys") || ownKeys;

export default _mod16039("Reflect", "ownKeys") || ownKeys;
