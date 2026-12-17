// Module ID: 16435
// Function ID: 16436
// Dependencies: [16403, 16404, 16436]

// Module 16435
import _mod16404 from "module_16404" /* 16404 */;
import _mod16436 from "module_16436" /* 16436 */;
import getOwnPropertyDescriptor from "module_16403" /* 16403 */;

const f68621 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16436("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16404(f68621);

export default !getOwnPropertyDescriptor && !_mod16404(f68621);
