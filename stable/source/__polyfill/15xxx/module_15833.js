// Module ID: 15833
// Function ID: 15834
// Dependencies: [15801, 15802, 15834]

// Module 15833
import _mod15802 from "module_15802" /* 15802 */;
import _mod15834 from "module_15834" /* 15834 */;
import getOwnPropertyDescriptor from "module_15801" /* 15801 */;

const f66567 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod15834("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod15802(f66567);

export default !getOwnPropertyDescriptor && !_mod15802(f66567);
