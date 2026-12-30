// Module ID: 16848
// Function ID: 16849
// Dependencies: [16849, 16851, 16858, 16881, 16869, 16883, 16879, 16884]

// Module 16848
import _mod16849 from "module_16849" /* 16849 */;
import _mod16851 from "module_16851" /* 16851 */;
import _mod16858 from "module_16858" /* 16858 */;
import _mod16869 from "module_16869" /* 16869 */;
import _mod16879 from "module_16879" /* 16879 */;
import _mod16881 from "module_16881" /* 16881 */;
import _mod16883 from "module_16883" /* 16883 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16884 */;

if (!_mod16849) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16851(arg0);
    const tmp4 = _mod16858(arg1);
    if (!_mod16881) {
      if (_mod16869(tmp3, tmp4)) {
        const tmpResult = _mod16883;
        const tmpResult2 = _mod16879;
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
