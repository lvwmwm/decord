// Module ID: 16883
// Function ID: 16884
// Dependencies: [16884, 16886, 16893, 16916, 16904, 16918, 16914, 16919]

// Module 16883
import _mod16884 from "module_16884" /* 16884 */;
import _mod16886 from "module_16886" /* 16886 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16904 from "module_16904" /* 16904 */;
import _mod16914 from "module_16914" /* 16914 */;
import _mod16916 from "module_16916" /* 16916 */;
import _mod16918 from "module_16918" /* 16918 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16919 */;

if (!_mod16884) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16886(arg0);
    const tmp4 = _mod16893(arg1);
    if (!_mod16916) {
      if (_mod16904(tmp3, tmp4)) {
        const tmpResult = _mod16918;
        const tmpResult2 = _mod16914;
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
