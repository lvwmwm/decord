// Module ID: 16558
// Function ID: 16559
// Dependencies: [16526, 16527, 16559]

// Module 16558
import _mod16527 from "module_16527" /* 16527 */;
import _mod16559 from "module_16559" /* 16559 */;
import getOwnPropertyDescriptor from "module_16526" /* 16526 */;

const f68953 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16559("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16527(f68953);

export default !getOwnPropertyDescriptor && !_mod16527(f68953);
