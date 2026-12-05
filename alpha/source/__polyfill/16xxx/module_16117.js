// Module ID: 16117
// Function ID: 16118
// Dependencies: [16085, 16086, 16118]

// Module 16117
import _mod16086 from "module_16086" /* 16086 */;
import _mod16118 from "module_16118" /* 16118 */;
import getOwnPropertyDescriptor from "module_16085" /* 16085 */;

const f67352 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16118("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16086(f67352);

export default !getOwnPropertyDescriptor && !_mod16086(f67352);
