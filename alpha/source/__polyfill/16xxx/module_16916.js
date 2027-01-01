// Module ID: 16916
// Function ID: 16917
// Dependencies: [16884, 16885, 16917]

// Module 16916
import _mod16885 from "module_16885" /* 16885 */;
import _mod16917 from "module_16917" /* 16917 */;
import getOwnPropertyDescriptor from "module_16884" /* 16884 */;

const f70309 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16917("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16885(f70309);

export default !getOwnPropertyDescriptor && !_mod16885(f70309);
