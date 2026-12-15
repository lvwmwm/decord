// Module ID: 16272
// Function ID: 16273
// Dependencies: [16273, 16275, 16282, 16305, 16293, 16307, 16303, 16308]

// Module 16272
import _mod16273 from "module_16273" /* 16273 */;
import _mod16275 from "module_16275" /* 16275 */;
import _mod16282 from "module_16282" /* 16282 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16303 from "module_16303" /* 16303 */;
import _mod16305 from "module_16305" /* 16305 */;
import _mod16307 from "module_16307" /* 16307 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16308 */;

if (!_mod16273) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16275(arg0);
    const tmp4 = _mod16282(arg1);
    if (!_mod16305) {
      if (_mod16293(tmp3, tmp4)) {
        const tmpResult = _mod16307;
        const tmpResult2 = _mod16303;
        return tmpResult(!tmpResult2(propertyIsEnumerable.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {
      }
    }
  };
}

export const f = getOwnPropertyDescriptor;
