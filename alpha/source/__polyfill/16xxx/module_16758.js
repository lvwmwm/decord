// Module ID: 16758
// Function ID: 16759
// Dependencies: [16726, 16727, 16759]

// Module 16758
import _mod16727 from "module_16727" /* 16727 */;
import _mod16759 from "module_16759" /* 16759 */;
import getOwnPropertyDescriptor from "module_16726" /* 16726 */;

const f69591 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16759("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16727(f69591);

export default !getOwnPropertyDescriptor && !_mod16727(f69591);
