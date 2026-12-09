// Module ID: 16174
// Function ID: 16175
// Dependencies: [16142, 16143, 16175]

// Module 16174
import _mod16143 from "module_16143" /* 16143 */;
import _mod16175 from "module_16175" /* 16175 */;
import getOwnPropertyDescriptor from "module_16142" /* 16142 */;

const f67470 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16175("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16143(f67470);

export default !getOwnPropertyDescriptor && !_mod16143(f67470);
