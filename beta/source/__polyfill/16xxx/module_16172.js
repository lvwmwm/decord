// Module ID: 16172
// Function ID: 16173
// Dependencies: [16140, 16141, 16173]

// Module 16172
import _mod16141 from "module_16141" /* 16141 */;
import _mod16173 from "module_16173" /* 16173 */;
import getOwnPropertyDescriptor from "module_16140" /* 16140 */;

const f67426 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16173("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16141(f67426);

export default !getOwnPropertyDescriptor && !_mod16141(f67426);
