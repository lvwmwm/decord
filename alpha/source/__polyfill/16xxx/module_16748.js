// Module ID: 16748
// Function ID: 16749
// Dependencies: [16716, 16717, 16749]

// Module 16748
import _mod16717 from "module_16717" /* 16717 */;
import _mod16749 from "module_16749" /* 16749 */;
import getOwnPropertyDescriptor from "module_16716" /* 16716 */;

const f69522 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16749("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16717(f69522);

export default !getOwnPropertyDescriptor && !_mod16717(f69522);
