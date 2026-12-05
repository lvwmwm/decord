// Module ID: 16046
// Function ID: 16047
// Dependencies: [16014, 16015, 16047]

// Module 16046
import _mod16015 from "module_16015" /* 16015 */;
import _mod16047 from "module_16047" /* 16047 */;
import getOwnPropertyDescriptor from "module_16014" /* 16014 */;

const f67499 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16047("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16015(f67499);

export default !getOwnPropertyDescriptor && !_mod16015(f67499);
