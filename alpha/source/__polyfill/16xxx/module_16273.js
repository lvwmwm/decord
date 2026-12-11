// Module ID: 16273
// Function ID: 16274
// Dependencies: [16241, 16242, 16274]

// Module 16273
import _mod16242 from "module_16242" /* 16242 */;
import _mod16274 from "module_16274" /* 16274 */;
import getOwnPropertyDescriptor from "module_16241" /* 16241 */;

const f67921 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16274("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16242(f67921);

export default !getOwnPropertyDescriptor && !_mod16242(f67921);
