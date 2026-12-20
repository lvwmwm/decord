// Module ID: 16618
// Function ID: 16619
// Dependencies: [16586, 16587, 16619]

// Module 16618
import _mod16587 from "module_16587" /* 16587 */;
import _mod16619 from "module_16619" /* 16619 */;
import getOwnPropertyDescriptor from "module_16586" /* 16586 */;

const f69156 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16619("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16587(f69156);

export default !getOwnPropertyDescriptor && !_mod16587(f69156);
