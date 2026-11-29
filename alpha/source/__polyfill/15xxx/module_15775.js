// Module ID: 15775
// Function ID: 15776
// Dependencies: [15743, 15744, 15776]

// Module 15775
import _mod15744 from "module_15744" /* 15744 */;
import _mod15776 from "module_15776" /* 15776 */;
import getOwnPropertyDescriptor from "module_15743" /* 15743 */;

const f66435 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod15776("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod15744(f66435);

export default !getOwnPropertyDescriptor && !_mod15744(f66435);
