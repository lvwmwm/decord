// Module ID: 16759
// Function ID: 16760
// Dependencies: [16727, 16728, 16760]

// Module 16759
import _mod16728 from "module_16728" /* 16728 */;
import _mod16760 from "module_16760" /* 16760 */;
import getOwnPropertyDescriptor from "module_16727" /* 16727 */;

const f69605 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16760("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16728(f69605);

export default !getOwnPropertyDescriptor && !_mod16728(f69605);
