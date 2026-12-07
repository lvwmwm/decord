// Module ID: 16173
// Function ID: 16174
// Dependencies: [16141, 16142, 16174]

// Module 16173
import _mod16142 from "module_16142" /* 16142 */;
import _mod16174 from "module_16174" /* 16174 */;
import getOwnPropertyDescriptor from "module_16141" /* 16141 */;

const f67444 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16174("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16142(f67444);

export default !getOwnPropertyDescriptor && !_mod16142(f67444);
