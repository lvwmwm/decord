// Module ID: 16302
// Function ID: 16303
// Dependencies: [16270, 16271, 16303]

// Module 16302
import _mod16271 from "module_16271" /* 16271 */;
import _mod16303 from "module_16303" /* 16303 */;
import getOwnPropertyDescriptor from "module_16270" /* 16270 */;

const f68114 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16303("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16271(f68114);

export default !getOwnPropertyDescriptor && !_mod16271(f68114);
