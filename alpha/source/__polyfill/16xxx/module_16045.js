// Module ID: 16045
// Function ID: 16046
// Dependencies: [16013, 16014, 16046]

// Module 16045
import _mod16014 from "module_16014" /* 16014 */;
import _mod16046 from "module_16046" /* 16046 */;
import getOwnPropertyDescriptor from "module_16013" /* 16013 */;

const f67494 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16046("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16014(f67494);

export default !getOwnPropertyDescriptor && !_mod16014(f67494);
