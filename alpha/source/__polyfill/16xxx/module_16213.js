// Module ID: 16213
// Function ID: 16214
// Dependencies: [16181, 16182, 16214]

// Module 16213
import _mod16182 from "module_16182" /* 16182 */;
import _mod16214 from "module_16214" /* 16214 */;
import getOwnPropertyDescriptor from "module_16181" /* 16181 */;

const f67695 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16214("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16182(f67695);

export default !getOwnPropertyDescriptor && !_mod16182(f67695);
