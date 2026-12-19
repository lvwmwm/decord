// Module ID: 16305
// Function ID: 16306
// Dependencies: [16273, 16274, 16306]

// Module 16305
import _mod16274 from "module_16274" /* 16274 */;
import _mod16306 from "module_16306" /* 16306 */;
import getOwnPropertyDescriptor from "module_16273" /* 16273 */;

const f68139 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16306("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16274(f68139);

export default !getOwnPropertyDescriptor && !_mod16274(f68139);
