// Module ID: 16623
// Function ID: 16624
// Dependencies: [16591, 16592, 16624]

// Module 16623
import _mod16592 from "module_16592" /* 16592 */;
import _mod16624 from "module_16624" /* 16624 */;
import getOwnPropertyDescriptor from "module_16591" /* 16591 */;

const f69182 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16624("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16592(f69182);

export default !getOwnPropertyDescriptor && !_mod16592(f69182);
