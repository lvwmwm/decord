// Module ID: 16869
// Function ID: 16870
// Dependencies: [16870, 16872, 16879, 16902, 16890, 16904, 16900, 16905]

// Module 16869
import _mod16870 from "module_16870" /* 16870 */;
import _mod16872 from "module_16872" /* 16872 */;
import _mod16879 from "module_16879" /* 16879 */;
import _mod16890 from "module_16890" /* 16890 */;
import _mod16900 from "module_16900" /* 16900 */;
import _mod16902 from "module_16902" /* 16902 */;
import _mod16904 from "module_16904" /* 16904 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16905 */;

if (!_mod16870) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16872(arg0);
    const tmp4 = _mod16879(arg1);
    if (!_mod16902) {
      if (_mod16890(tmp3, tmp4)) {
        const tmpResult = _mod16904;
        const tmpResult2 = _mod16900;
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
