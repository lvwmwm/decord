// Module ID: 16394
// Function ID: 16395
// Dependencies: [16362, 16363, 16395]

// Module 16394
import _mod16363 from "module_16363" /* 16363 */;
import _mod16395 from "module_16395" /* 16395 */;
import getOwnPropertyDescriptor from "module_16362" /* 16362 */;

const f68421 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16395("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16363(f68421);

export default !getOwnPropertyDescriptor && !_mod16363(f68421);
