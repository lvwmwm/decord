// Module ID: 16301
// Function ID: 16302
// Dependencies: [16269, 16270, 16302]

// Module 16301
import _mod16270 from "module_16270" /* 16270 */;
import _mod16302 from "module_16302" /* 16302 */;
import getOwnPropertyDescriptor from "module_16269" /* 16269 */;

const f68088 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16302("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16270(f68088);

export default !getOwnPropertyDescriptor && !_mod16270(f68088);
