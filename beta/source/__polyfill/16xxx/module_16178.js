// Module ID: 16178
// Function ID: 16179
// Dependencies: [16144, 16165, 16179, 16189, 16190]

// Module 16178
import _mod16144 from "module_16144" /* 16144 */;
import _mod16165 from "module_16165" /* 16165 */;
import f2 from "f" /* 16179 */;
import _mod16189 from "module_16189" /* 16189 */;
import _mod16190 from "module_16190" /* 16190 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16189(arg0));
  const f = _mod16190.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16144([].concat);
_mod16165("Reflect", "ownKeys") || ownKeys;

export default _mod16165("Reflect", "ownKeys") || ownKeys;
