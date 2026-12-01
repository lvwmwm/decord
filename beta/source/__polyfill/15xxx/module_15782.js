// Module ID: 15782
// Function ID: 15783
// Dependencies: [15748, 15769, 15783, 15793, 15794]

// Module 15782
import _mod15748 from "module_15748" /* 15748 */;
import _mod15769 from "module_15769" /* 15769 */;
import f2 from "f" /* 15783 */;
import _mod15793 from "module_15793" /* 15793 */;
import _mod15794 from "module_15794" /* 15794 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod15793(arg0));
  const f = _mod15794.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod15748([].concat);
_mod15769("Reflect", "ownKeys") || ownKeys;

export default _mod15769("Reflect", "ownKeys") || ownKeys;
