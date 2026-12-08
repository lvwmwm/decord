// Module ID: 16186
// Function ID: 16187
// Dependencies: [16154, 16155, 16187]

// Module 16186
import _mod16155 from "module_16155" /* 16155 */;
import _mod16187 from "module_16187" /* 16187 */;
import getOwnPropertyDescriptor from "module_16154" /* 16154 */;

const f67531 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16187("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16155(f67531);

export default !getOwnPropertyDescriptor && !_mod16155(f67531);
