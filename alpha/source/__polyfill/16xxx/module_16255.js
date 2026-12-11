// Module ID: 16255
// Function ID: 16256
// Dependencies: [16223, 16224, 16256]

// Module 16255
import _mod16224 from "module_16224" /* 16224 */;
import _mod16256 from "module_16256" /* 16256 */;
import getOwnPropertyDescriptor from "module_16223" /* 16223 */;

const f67817 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16256("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16224(f67817);

export default !getOwnPropertyDescriptor && !_mod16224(f67817);
