// Module ID: 15776
// Function ID: 15777
// Dependencies: [15744, 15745, 15777]

// Module 15776
import _mod15745 from "module_15745" /* 15745 */;
import _mod15777 from "module_15777" /* 15777 */;
import getOwnPropertyDescriptor from "module_15744" /* 15744 */;

const f66444 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod15777("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod15745(f66444);

export default !getOwnPropertyDescriptor && !_mod15745(f66444);
