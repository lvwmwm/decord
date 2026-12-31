// Module ID: 16902
// Function ID: 16903
// Dependencies: [16870, 16871, 16903]

// Module 16902
import _mod16871 from "module_16871" /* 16871 */;
import _mod16903 from "module_16903" /* 16903 */;
import getOwnPropertyDescriptor from "module_16870" /* 16870 */;

const f70228 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16903("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16871(f70228);

export default !getOwnPropertyDescriptor && !_mod16871(f70228);
