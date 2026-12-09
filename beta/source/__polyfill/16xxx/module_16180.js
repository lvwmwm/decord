// Module ID: 16180
// Function ID: 16181
// Dependencies: [16146, 16167, 16181, 16191, 16192]

// Module 16180
import _mod16146 from "module_16146" /* 16146 */;
import _mod16167 from "module_16167" /* 16167 */;
import f2 from "f" /* 16181 */;
import _mod16191 from "module_16191" /* 16191 */;
import _mod16192 from "module_16192" /* 16192 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16191(arg0));
  const f = _mod16192.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16146([].concat);
_mod16167("Reflect", "ownKeys") || ownKeys;

export default _mod16167("Reflect", "ownKeys") || ownKeys;
