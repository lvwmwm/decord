// Module ID: 16818
// Function ID: 16819
// Dependencies: [16786, 16787, 16819]

// Module 16818
import _mod16787 from "module_16787" /* 16787 */;
import _mod16819 from "module_16819" /* 16819 */;
import getOwnPropertyDescriptor from "module_16786" /* 16786 */;

const f69870 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16819("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16787(f69870);

export default !getOwnPropertyDescriptor && !_mod16787(f69870);
