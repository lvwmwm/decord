// Module ID: 16767
// Function ID: 16768
// Dependencies: [16735, 16736, 16768]

// Module 16767
import _mod16736 from "module_16736" /* 16736 */;
import _mod16768 from "module_16768" /* 16768 */;
import getOwnPropertyDescriptor from "module_16735" /* 16735 */;

const f69642 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16768("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16736(f69642);

export default !getOwnPropertyDescriptor && !_mod16736(f69642);
