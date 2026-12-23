// Module ID: 16752
// Function ID: 16753
// Dependencies: [16718, 16739, 16753, 16763, 16764]

// Module 16752
import _mod16718 from "module_16718" /* 16718 */;
import _mod16739 from "module_16739" /* 16739 */;
import f2 from "f" /* 16753 */;
import _mod16763 from "module_16763" /* 16763 */;
import _mod16764 from "module_16764" /* 16764 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16763(arg0));
  const f = _mod16764.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16718([].concat);
_mod16739("Reflect", "ownKeys") || ownKeys;

export default _mod16739("Reflect", "ownKeys") || ownKeys;
