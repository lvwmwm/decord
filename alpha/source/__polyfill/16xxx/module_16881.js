// Module ID: 16881
// Function ID: 16882
// Dependencies: [16849, 16850, 16882]

// Module 16881
import _mod16850 from "module_16850" /* 16850 */;
import _mod16882 from "module_16882" /* 16882 */;
import getOwnPropertyDescriptor from "module_16849" /* 16849 */;

const f70161 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16882("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16850(f70161);

export default !getOwnPropertyDescriptor && !_mod16850(f70161);
