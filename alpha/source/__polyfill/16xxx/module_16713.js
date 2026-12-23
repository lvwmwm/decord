// Module ID: 16713
// Function ID: 16714
// Dependencies: [16714, 16716, 16723, 16746, 16734, 16748, 16744, 16749]

// Module 16713
import _mod16714 from "module_16714" /* 16714 */;
import _mod16716 from "module_16716" /* 16716 */;
import _mod16723 from "module_16723" /* 16723 */;
import _mod16734 from "module_16734" /* 16734 */;
import _mod16744 from "module_16744" /* 16744 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16748 from "module_16748" /* 16748 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16749 */;

if (!_mod16714) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16716(arg0);
    const tmp4 = _mod16723(arg1);
    if (!_mod16746) {
      if (_mod16734(tmp3, tmp4)) {
        const tmpResult = _mod16748;
        const tmpResult2 = _mod16744;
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
