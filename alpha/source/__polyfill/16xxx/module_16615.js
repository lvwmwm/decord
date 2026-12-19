// Module ID: 16615
// Function ID: 16616
// Dependencies: [16583, 16584, 16616]

// Module 16615
import _mod16584 from "module_16584" /* 16584 */;
import _mod16616 from "module_16616" /* 16616 */;
import getOwnPropertyDescriptor from "module_16583" /* 16583 */;

const f69142 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16616("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16584(f69142);

export default !getOwnPropertyDescriptor && !_mod16584(f69142);
