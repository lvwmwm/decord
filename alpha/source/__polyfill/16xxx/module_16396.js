// Module ID: 16396
// Function ID: 16397
// Dependencies: [16364, 16365, 16397]

// Module 16396
import _mod16365 from "module_16365" /* 16365 */;
import _mod16397 from "module_16397" /* 16397 */;
import getOwnPropertyDescriptor from "module_16364" /* 16364 */;

const f68439 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16397("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16365(f68439);

export default !getOwnPropertyDescriptor && !_mod16365(f68439);
