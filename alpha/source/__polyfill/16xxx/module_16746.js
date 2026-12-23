// Module ID: 16746
// Function ID: 16747
// Dependencies: [16714, 16715, 16747]

// Module 16746
import _mod16715 from "module_16715" /* 16715 */;
import _mod16747 from "module_16747" /* 16747 */;
import getOwnPropertyDescriptor from "module_16714" /* 16714 */;

const f69506 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16747("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16715(f69506);

export default !getOwnPropertyDescriptor && !_mod16715(f69506);
